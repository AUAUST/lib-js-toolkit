import type { Rule } from "eslint";

import { readGlobalPath } from "#extensions/eslint/internals/readGlobalPath.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { replaceWithHelper } from "#extensions/eslint/internals/replaceWithHelper.ts";
import { getPath } from "#modules/object/utils/getPath.ts";
import type { Relation, StaticNative } from "#extensions/eslint/types";

const closeness = ["equal", "nullsafe", "variant"] as const;

/**
 * Lists the helpers closest to a native, those only related further left out.
 */
function listClosest(covering: readonly Relation[]): readonly Relation[] {
  const closest = closeness.find((relation) => {
    return covering.some((candidate) => candidate.relation === relation);
  });

  return covering.filter(({ relation }) => relation === closest);
}

/**
 * Tells whether `node` is written to or deleted rather than read.
 */
function isTarget(node: Rule.Node): boolean {
  const { parent } = node;

  switch (parent?.type) {
    case "AssignmentExpression": {
      return parent.left === node;
    }

    case "UnaryExpression": {
      return parent.operator === "delete";
    }

    case "UpdateExpression":
    case "ForInStatement":
    case "ForOfStatement": {
      return true;
    }

    default: {
      return false;
    }
  }
}

function isCallee(node: Rule.Node): boolean {
  const { parent } = node;

  return parent?.type === "CallExpression" && parent.callee === node;
}

/**
 * Tells whether the call of `node` shows arguments the helper takes, and states
 * no type arguments, which the helper may declare otherwise.
 */
function fitsCall(node: Rule.Node, { parameters }: Relation): boolean {
  const { parent } = node;

  if (parent?.type !== "CallExpression" || parent.callee !== node) {
    return false;
  }

  const { minimum } = parameters;
  const maximum = parameters.maximum ?? Infinity;

  const given = parent.arguments.filter(({ type }) => type !== "SpreadElement");
  const spreads = given.length < parent.arguments.length;

  return (
    given.length >= minimum &&
    (spreads ? maximum === Infinity : given.length <= maximum)
  );
}

function readNative(path: string): unknown {
  return getPath(globalThis, path.split("."));
}

/**
 * Creates the rule reporting the static natives of one global, `natives`,
 * that helpers cover.
 *
 * @pure
 */
export function createNativeRule(
  natives: readonly StaticNative[],
): Rule.RuleModule {
  const byPath = new Map(natives.map((native) => [native.path, native]));

  return {
    meta: {
      type: "suggestion",
      docs: {
        description: `Use toolkit's helpers instead of the natives of \`${natives[0]?.global}\` they cover.`,
      },
      fixable: "code",
      hasSuggestions: true,
      messages: {
        native: "Use {{helpers}} instead of `{{native}}`.",
        equal: "Replace with `{{helper}}` from `{{entry}}`.",
        nullsafe: "Replace with `{{helper}}` from `{{entry}}`, which also takes a nullish input.",
        variant: "Replace with `{{helper}}` from `{{entry}}`, which behaves differently.",
      },
      schema: [],
    },
    create(context) {
      const { sourceCode } = context;

      function check(node: Rule.Node): void {
        const path = readGlobalPath(node, sourceCode.getScope(node));
        const native = path === undefined ? undefined : byPath.get(path);

        if (
          native === undefined ||
          isTarget(node) ||
          (native.path === native.global && !isCallee(node))
        ) {
          return;
        }

        const closest = listClosest(native.covering);

        const offers = node.type === "Property"
          ? []
          : closest.flatMap((relation) => {
              const replacement = replaceWithHelper(
                sourceCode,
                node,
                relation,
                (name) => {
                  return [{ range: sourceCode.getRange(node), text: name }];
                },
              );

              return replacement ? { relation, ...replacement } : [];
            });

        const [offer] = offers;

        const isDropIn = (
          offer?.relation.relation === "equal" &&
          offer.isLossless &&
          readTypeArguments(sourceCode, node.parent) === undefined &&
          (fitsCall(node, offer.relation) ||
            readHelper(offer.relation) === readNative(native.path))
        );

        context.report({
          node,
          messageId: "native",
          data: {
            native: native.path,
            helpers: closest
              .map(({ helper, entry }) => `\`${helper}\` of \`${entry}\``)
              .join(" or "),
          },
          ...(isDropIn
            ? { fix: offer.fix }
            : {
                suggest: offers.map(({ relation, fix }) => {
                  return {
                    messageId: relation.relation,
                    data: { helper: relation.helper, entry: relation.entry },
                    fix,
                  };
                }),
              }),
        });
      }

      return {
        "MemberExpression": check,
        "CallExpression > Identifier.callee": check,
        "ObjectPattern > Property": check,
      };
    },
  };
}

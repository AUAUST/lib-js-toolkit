import type { Rule } from "eslint";

import { replaceWithHelper } from "#extensions/eslint/internals/replaceWithHelper.ts";
import type { NativeUse, Relation } from "#extensions/eslint/types";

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

function report(
  context: Rule.RuleContext,
  { node, native, write, isNullable = false, isDropIn }: NativeUse,
): void {
  const closest = listClosest(native.covering);

  const offers = closest.flatMap((relation) => {
    const replacement = (
      write && replaceWithHelper(context.sourceCode, node, relation, write)
    );

    return replacement ? { relation, ...replacement } : [];
  });

  const [offer] = offers;

  context.report({
    node,
    messageId: "native",
    data: {
      native: native.path,
      helpers: closest
        .map(({ helper, entry }) => `\`${helper}\` of \`${entry}\``)
        .join(" or "),
    },
    ...(offer?.isLossless && isDropIn(offer.relation)
      ? { fix: offer.fix }
      : {
          suggest: offers.map(({ relation, fix }) => {
            return {
              messageId: isNullable && relation.relation === "equal"
                ? "unguarded"
                : relation.relation,
              data: { helper: relation.helper, entry: relation.entry },
              fix,
            };
          }),
        }),
  });
}

/**
 * Defines a rule reporting uses of natives with the helpers closest to them:
 * `listen` creates its listeners, given the function reporting a use.
 *
 * @pure
 */
export function defineNativeRule(
  description: string,
  listen: (
    context: Rule.RuleContext,
    reportUse: (use: NativeUse) => void,
  ) => Rule.RuleListener,
): Rule.RuleModule {
  return {
    meta: {
      type: "suggestion",
      docs: {
        description,
      },
      fixable: "code",
      hasSuggestions: true,
      messages: {
        native: "Use {{helpers}} instead of `{{native}}`.",
        equal: "Replace with `{{helper}}` from `{{entry}}`.",
        unguarded: "Replace with `{{helper}}` from `{{entry}}`, which takes no nullish input.",
        nullsafe: "Replace with `{{helper}}` from `{{entry}}`, which also takes a nullish input.",
        variant: "Replace with `{{helper}}` from `{{entry}}`, which behaves differently.",
      },
      schema: [],
    },
    create(context) {
      return listen(context, (use) => {
        report(context, use);
      });
    },
  };
}

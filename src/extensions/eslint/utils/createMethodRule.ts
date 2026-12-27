import { hasSideEffect } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { defineNativeRule } from "#extensions/eslint/internals/defineNativeRule.ts";
import { fitsMethodCall } from "#extensions/eslint/internals/fitsMethodCall.ts";
import { isShortCircuited } from "#extensions/eslint/internals/isShortCircuited.ts";
import { isTypeAssertedNonNull } from "#extensions/eslint/internals/isTypeAssertedNonNull.ts";
import { readMethodPath } from "#extensions/eslint/internals/readMethodPath.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { readTypeServices } from "#extensions/eslint/internals/readTypeServices.ts";
import { replaceMethodCall } from "#extensions/eslint/internals/replaceMethodCall.ts";
import type { Edit, Native, NodeOf } from "#extensions/eslint/types";

type Call = NodeOf<"CallExpression">;

/**
 * Finds the end of `link`, a call, when the chain it stands in goes on
 * reading its result.
 */
function findContinuation(link: Rule.Node): Rule.Node | undefined {
  const { parent } = link;

  if (parent !== null && isTypeAssertedNonNull(parent)) {
    return findContinuation(parent);
  }

  const isContinued = (
    (parent?.type === "MemberExpression" && parent.object === link) ||
    (parent?.type === "CallExpression" && parent.callee === link)
  );

  return isContinued ? link : undefined;
}

/**
 * Makes the link after `node` optional, unless it is.
 */
function guardLink(sourceCode: SourceCode, node: Rule.Node): readonly Edit[] {
  const next = sourceCode.getTokenAfter(node);

  if (next === null || next.value === "?.") {
    return [];
  }

  const [start, end] = next.range;

  return [{ range: [start, next.value === "." ? end : start], text: "?." }];
}

/**
 * Tells whether no argument of `call` does or reads anything, which a helper
 * would have it do for a nullish object too.
 */
function hasInertArguments(
  sourceCode: SourceCode,
  { arguments: values }: Call,
): boolean {
  return values.every((value) => {
    return !hasSideEffect(value, sourceCode, { considerGetters: true });
  });
}

/**
 * Creates the rule reporting the methods of one global, `natives`, called on
 * what its type says is an instance of it.
 *
 * @pure
 */
export function createMethodRule(natives: readonly Native[]): Rule.RuleModule {
  const byPath = new Map(natives.map((native) => [native.path, native]));

  const rule = defineNativeRule(
    `Use toolkit's helpers instead of the methods of \`${natives[0]?.global}\` they cover.`,
    ({ sourceCode }, report) => {
      const services = readTypeServices(sourceCode);

      return {
        CallExpression(node) {
          const call: Call = node;
          const callee = call.callee as Rule.Node;

          if (callee.type !== "MemberExpression") {
            return;
          }

          const path = readMethodPath(sourceCode, services, callee);
          const native = path === undefined ? undefined : byPath.get(path);

          if (native === undefined) {
            return;
          }

          const isNullable = isShortCircuited(callee);
          const continuation = isNullable ? findContinuation(call) : undefined;

          report({
            node: callee,
            native,
            isNullable,
            write(name) {
              return [
                ...replaceMethodCall(sourceCode, call, callee, name),
                ...(continuation ? guardLink(sourceCode, continuation) : []),
              ];
            },
            isDropIn(relation) {
              const isEquivalent = isNullable
                ? (
                    relation.relation === "nullsafe" &&
                    callee.optional &&
                    continuation === undefined &&
                    hasInertArguments(sourceCode, call)
                  )
                : relation.relation === "equal";

              return (
                isEquivalent &&
                !call.optional &&
                readTypeArguments(sourceCode, call) === undefined &&
                fitsMethodCall(services, call, relation)
              );
            },
          });
        },
      };
    },
  );

  // @debt ESLint types a rule's `docs` without the `requiresTypeChecking` field typescript-eslint established
  const docs: object = { ...rule.meta?.docs, requiresTypeChecking: true };

  return {
    ...rule,
    meta: { ...rule.meta, docs },
  };
}

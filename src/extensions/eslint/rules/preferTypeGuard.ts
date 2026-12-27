import type { Rule, SourceCode } from "eslint";

import { defineHelper } from "#extensions/eslint/internals/defineHelper.ts";
import { isGlobalRead } from "#extensions/eslint/internals/isGlobalRead.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import { isString } from "#modules/string/guards/isString.ts";
import type { NodeOf } from "#extensions/eslint/types";

type Comparison = NodeOf<"BinaryExpression">;

const guards = {
  bigint: "isBigInt",
  boolean: "isBoolean",
  function: "isFunction",
  number: "isNumber",
  string: "isString",
  symbol: "isSymbol",
  undefined: "isUndefined",
} as const;

/**
 * Reads the operand of a `typeof` compared with a type, along with the guard of
 * that type, `undefined` for any other comparison and for what a global holds.
 */
function readTypeTest(
  sourceCode: SourceCode,
  { left, operator, right }: Comparison,
): { operand: Rule.Node; guard: string } | undefined {
  const [
    test,
    type,
  ] = left.type === "UnaryExpression" ? [left, right] : [right, left];

  if (
    !/^[!=]==?$/u.test(operator) ||
    test.type !== "UnaryExpression" ||
    test.operator !== "typeof" ||
    type.type !== "Literal" ||
    !isString(type.value)
  ) {
    return;
  }

  const operand = test.argument as Rule.Node;
  const guard = getOwn(guards, type.value);

  return isString(guard) && !isGlobalRead(operand, sourceCode.getScope(operand))
    ? { operand, guard }
    : undefined;
}

/**
 * The rule reporting a `typeof` test a guard covers, those asking what the
 * runtime has aside.
 */
export const preferTypeGuard: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use a guard instead of comparing `typeof` with a type.",
    },
    fixable: "code",
    hasSuggestions: true,
    messages: {
      test: "Use `{{helper}}` of `{{entry}}` instead of comparing `typeof`.",
      guard: "Replace with `{{helper}}` from `{{entry}}`.",
      function: "Replace with `{{helper}}` from `{{entry}}`, which narrows to toolkit's `UnknownFn`.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    return {
      BinaryExpression(node) {
        const test = readTypeTest(sourceCode, node);

        if (test === undefined) {
          return;
        }

        const { operand, guard } = test;
        const isLoose = guard === guards.function;
        const negation = node.operator.startsWith("!") ? "!" : "";

        reportHelper(context, {
          node,
          helper: defineHelper(guard, "guard"),
          messageId: "test",
          offerId: isLoose ? "function" : "guard",
          isDropIn: !isLoose,
          write(name) {
            return replaceAround(
              sourceCode,
              sourceCode.getRange(node),
              operand,
              `${negation}${name}(`,
              ")",
            );
          },
        });
      },
    };
  },
};

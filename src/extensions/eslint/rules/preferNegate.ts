import type { Rule } from "eslint";

import { defineHelper } from "#extensions/eslint/internals/defineHelper.ts";
import { findHelperCalls } from "#extensions/eslint/internals/findHelperCalls.ts";
import { readOnlyExpression } from "#extensions/eslint/internals/readOnlyExpression.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import type { NodeOf } from "#extensions/eslint/types";

type Arrow = NodeOf<"ArrowFunctionExpression">;

const negate = defineHelper("negate", "predicate");

const empty = defineHelper("empty", "general");

/**
 * Reads the call `node` negates, passing it each of its arguments and nothing
 * else to a variable, `undefined` when it does anything else.
 */
function readNegated(node: Arrow): NodeOf<"CallExpression"> | undefined {
  const [rest, ...others] = node.params;
  const returned = readOnlyExpression(node, "ReturnStatement");

  if (
    node.async === true ||
    others.length > 0 ||
    rest?.type !== "RestElement" ||
    rest.argument.type !== "Identifier" ||
    returned?.type !== "UnaryExpression" ||
    returned.operator !== "!" ||
    returned.argument.type !== "CallExpression"
  ) {
    return;
  }

  const { name } = rest.argument;
  const call = returned.argument as NodeOf<"CallExpression">;
  const [passed, ...otherPassed] = call.arguments;

  const isForwarding = (
    !call.optional &&
    call.callee.type === "Identifier" &&
    call.callee.name !== name &&
    otherPassed.length === 0 &&
    passed?.type === "SpreadElement" &&
    passed.argument.type === "Identifier" &&
    passed.argument.name === name
  );

  return isForwarding ? call : undefined;
}

/**
 * The rule reporting a function that only negates another, which `negate` makes.
 */
export const preferNegate: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use `negate` instead of a function only negating another.",
    },
    hasSuggestions: true,
    messages: {
      negation: "Use `{{helper}}` of `{{entry}}` instead of a function only negating another.",
      negate: "Replace with `{{helper}}` from `{{entry}}`, which reads the function once and passes on the receiver.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;
    const emptyTests = findHelperCalls(sourceCode, empty);

    return {
      ArrowFunctionExpression(node) {
        const call = readNegated(node);

        if (call === undefined || emptyTests.has(call)) {
          return;
        }

        reportHelper(context, {
          node,
          helper: negate,
          messageId: "negation",
          offerId: "negate",
          isDropIn: false,
          write(name) {
            return replaceAround(
              sourceCode,
              sourceCode.getRange(node),
              call.callee as Rule.Node,
              `${name}(`,
              ")",
            );
          },
        });
      },
    };
  },
};

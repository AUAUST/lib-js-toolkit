import type { Rule } from "eslint";

import { readGlobalPath } from "#extensions/eslint/internals/readGlobalPath.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import type { Helper } from "#extensions/eslint/types";

const isError: Helper = {
  helper: "isError",
  entry: `${__NAME__}/error`,
};

/**
 * The rule reporting a class test on errors, which misses those of other realms.
 */
export const preferIsError: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use `isError` instead of `instanceof Error`.",
    },
    hasSuggestions: true,
    messages: {
      test: "Use `{{helper}}` of `{{entry}}` instead of `instanceof Error`.",
      guard: "Replace with `{{helper}}` from `{{entry}}`, which also recognises errors of other realms.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    return {
      BinaryExpression(node) {
        const { left, operator, right } = node;

        const isTested = (
          operator === "instanceof" &&
          readGlobalPath(right as Rule.Node, sourceCode.getScope(node)) ===
            "Error"
        );

        if (!isTested) {
          return;
        }

        reportHelper(context, {
          node,
          helper: isError,
          messageId: "test",
          offerId: "guard",
          isDropIn: false,
          write(name) {
            return replaceAround(
              sourceCode,
              sourceCode.getRange(node),
              left as Rule.Node,
              `${name}(`,
              ")",
            );
          },
        });
      },
    };
  },
};

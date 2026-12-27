import type { Rule } from "eslint";

import { isNewSet } from "#extensions/eslint/internals/isNewSet.ts";
import { readOnlyArgument } from "#extensions/eslint/internals/readOnlyArgument.ts";
import { readOnlySpread } from "#extensions/eslint/internals/readOnlySpread.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import type { Helper } from "#extensions/eslint/types";

const toDeduplicated: Helper = {
  helper: "toDeduplicated",
  entry: `${__NAME__}/array`,
};

/**
 * The rule reporting a new `Set` spread alone into an array, which
 * `toDeduplicated` names.
 */
export const preferToDeduplicated: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use `toDeduplicated` instead of spreading a new `Set` into an array.",
    },
    hasSuggestions: true,
    messages: {
      spread: "Use `{{helper}}` of `{{entry}}` instead of spreading a new `Set`.",
      toDeduplicated: "Replace with `{{helper}}` from `{{entry}}`, which refuses a string and returns `undefined` for a nullish input.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    return {
      ArrayExpression(node) {
        const spread = readOnlySpread(node);

        const items = spread && isNewSet(sourceCode, spread)
          ? readOnlyArgument(spread)
          : undefined;

        if (items === undefined) {
          return;
        }

        reportHelper(context, {
          node,
          helper: toDeduplicated,
          messageId: "spread",
          offerId: "toDeduplicated",
          isDropIn: false,
          write(name) {
            return replaceAround(
              sourceCode,
              sourceCode.getRange(node),
              items,
              `${name}(`,
              ")",
            );
          },
        });
      },
    };
  },
};

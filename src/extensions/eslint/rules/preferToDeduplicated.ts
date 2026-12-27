import type { Rule, SourceCode } from "eslint";

import { readGlobalPath } from "#extensions/eslint/internals/readGlobalPath.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import type { Helper, NodeOf } from "#extensions/eslint/types";

const toDeduplicated: Helper = {
  helper: "toDeduplicated",
  entry: `${__NAME__}/array`,
};

/**
 * Reads the items an array holds once each, spreading alone a new `Set` made
 * from them, `undefined` for any other array.
 */
function readItems(
  sourceCode: SourceCode,
  node: NodeOf<"ArrayExpression">,
): Rule.Node | undefined {
  const [spread, ...others] = node.elements;

  if (
    others.length > 0 ||
    spread?.type !== "SpreadElement" ||
    spread.argument.type !== "NewExpression"
  ) {
    return;
  }

  const { arguments: values, callee } = spread.argument;
  const [items, ...otherValues] = values;

  const isSet = (
    readGlobalPath(callee as Rule.Node, sourceCode.getScope(node)) === "Set"
  );

  return isSet && items?.type !== "SpreadElement" && otherValues.length === 0
    ? (items as Rule.Node | undefined)
    : undefined;
}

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
        const items = readItems(sourceCode, node);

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

import type { Rule } from "eslint";

import type { NodeOf } from "#extensions/eslint/types";

/**
 * Reads what an array spreads alone, `undefined` when it holds anything else.
 */
export function readOnlySpread({
  elements: [element, ...others],
}: NodeOf<"ArrayExpression">): Rule.Node | undefined {
  return element?.type === "SpreadElement" && others.length === 0
    ? (element.argument as Rule.Node)
    : undefined;
}

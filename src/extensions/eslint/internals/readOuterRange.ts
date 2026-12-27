import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import type { Edit } from "#extensions/eslint/types";

/**
 * Reads the range of an expression with the parentheses it stands in.
 */
export function readOuterRange(
  sourceCode: SourceCode,
  node: Rule.Node,
): Edit["range"] {
  let [start, end] = sourceCode.getRange(node);

  for (let depth = 1; isParenthesized(depth, node, sourceCode); depth++) {
    const opening = sourceCode.getTokenBefore(node, depth - 1);
    const closing = sourceCode.getTokenAfter(node, depth - 1);

    start = opening?.range[0] ?? start;
    end = closing?.range[1] ?? end;
  }

  return [start, end];
}

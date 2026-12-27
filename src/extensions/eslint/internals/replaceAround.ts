import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import type { Edit } from "#extensions/eslint/types";

/**
 * Replaces the code of `node` around `inner`, an expression it holds, which stays
 * as written with the parentheses it stands in.
 */
export function replaceAround(
  sourceCode: SourceCode,
  node: Rule.Node,
  inner: Rule.Node,
  before: string,
  after: string,
): readonly Edit[] {
  const [start, end] = sourceCode.getRange(node);

  let [innerStart, innerEnd] = sourceCode.getRange(inner);

  for (let depth = 1; isParenthesized(depth, inner, sourceCode); depth++) {
    const opening = sourceCode.getTokenBefore(inner, depth - 1);
    const closing = sourceCode.getTokenAfter(inner, depth - 1);

    innerStart = opening?.range[0] ?? innerStart;
    innerEnd = closing?.range[1] ?? innerEnd;
  }

  return [
    { range: [start, innerStart], text: before },
    { range: [innerEnd, end], text: after },
  ];
}

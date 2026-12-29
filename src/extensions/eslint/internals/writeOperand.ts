import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { readOuterRange } from "#extensions/eslint/internals/readOuterRange.ts";
import type { Edit } from "#extensions/eslint/types";

/**
 * Writes `node` as it stands, between parentheses unless it `isBare`.
 */
export function writeOperand(
  sourceCode: SourceCode,
  node: Rule.Node,
  isBare: boolean,
): readonly (string | Edit["range"])[] {
  const range = readOuterRange(sourceCode, node);

  return isBare || isParenthesized(node, sourceCode)
    ? [range]
    : ["(", range, ")"];
}

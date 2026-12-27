import type { Rule, SourceCode } from "eslint";

import { readOuterRange } from "#extensions/eslint/internals/readOuterRange.ts";
import type { Edit } from "#extensions/eslint/types";

/**
 * Replaces the code of a range around `inner`, an expression it holds, which
 * stays as written with the parentheses it stands in.
 */
export function replaceAround(
  sourceCode: SourceCode,
  [start, end]: Edit["range"],
  inner: Rule.Node,
  before: string,
  after: string,
): readonly Edit[] {
  const [innerStart, innerEnd] = readOuterRange(sourceCode, inner);

  return [
    { range: [start, innerStart], text: before },
    { range: [innerEnd, end], text: after },
  ];
}

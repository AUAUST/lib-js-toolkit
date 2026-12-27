import type { Rule, SourceCode } from "eslint";

import { readOuterRange } from "#extensions/eslint/internals/readOuterRange.ts";
import type { Edit, NodeOf } from "#extensions/eslint/types";

/**
 * Reads the range from the first to the last of `nodes`, neighbours in the code;
 * an empty one without any.
 */
export function readSpan(
  sourceCode: SourceCode,
  nodes: NodeOf<"CallExpression">["arguments"],
): Edit["range"] {
  const [first] = nodes;
  const last = nodes.at(-1);

  return first && last
    ? [
        readOuterRange(sourceCode, first as Rule.Node)[0],
        readOuterRange(sourceCode, last as Rule.Node)[1],
      ]
    : [0, 0];
}

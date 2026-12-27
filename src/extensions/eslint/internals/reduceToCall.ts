import type { Rule, SourceCode } from "eslint";

import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import type { Edit, NodeOf } from "#extensions/eslint/types";

/**
 * Reduces the code of `node` to `kept`, the part holding `call` or `call` itself,
 * which then calls the function `name`, `before` standing ahead of it.
 */
export function reduceToCall(
  sourceCode: SourceCode,
  node: Rule.Node,
  kept: Rule.Node,
  { callee }: NodeOf<"CallExpression">,
  name: string,
  before = "",
): readonly Edit[] {
  return [
    { range: sourceCode.getRange(callee), text: name },
    ...replaceAround(sourceCode, sourceCode.getRange(node), kept, before, ""),
  ];
}

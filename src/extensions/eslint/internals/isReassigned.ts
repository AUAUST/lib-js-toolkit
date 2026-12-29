import type { SourceCode } from "eslint";

import type { NodeOf } from "#extensions/eslint/types";

/**
 * Tells whether anything after its declaration assigns the variable of `node`.
 */
export function isReassigned(
  sourceCode: SourceCode,
  node: NodeOf<"VariableDeclarator">,
): boolean {
  return sourceCode.getDeclaredVariables(node).some(({ defs, references }) => {
    return (
      defs.length > 1 ||
      references.some((reference) => {
        return reference.isWrite() && reference.init !== true;
      })
    );
  });
}

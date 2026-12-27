import type { SourceCode } from "eslint";

import type { Edit, ImportDeclaration, NodeOf } from "#extensions/eslint/types";

/**
 * Lists the ranges of the names referring to what `specifier` imports.
 */
export function listReferences(
  sourceCode: SourceCode,
  specifier: ImportDeclaration["specifiers"][number],
): readonly Edit["range"][] {
  return sourceCode.getDeclaredVariables(specifier).flatMap((variable) => {
    return variable.references.map(({ identifier }) => {
      return sourceCode.getRange(identifier as NodeOf<"Identifier">);
    });
  });
}

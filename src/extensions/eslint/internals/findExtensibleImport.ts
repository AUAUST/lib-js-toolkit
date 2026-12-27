import type { SourceCode } from "eslint";

import { isTypeImport } from "#extensions/eslint/internals/isTypeImport.ts";
import type { ImportDeclaration } from "#extensions/eslint/types";

/**
 * Finds the import of values by name from `entry` that can take another name.
 */
export function findExtensibleImport(
  { ast }: SourceCode,
  entry: string,
): ImportDeclaration | undefined {
  return ast.body
    .filter((node) => node.type === "ImportDeclaration")
    .find((declaration) => {
      return (
        declaration.source.value === entry &&
        !isTypeImport(declaration) &&
        declaration.specifiers.at(-1)?.type === "ImportSpecifier"
      );
    });
}

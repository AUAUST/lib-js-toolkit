import type { ImportDeclaration } from "#extensions/eslint/types";

type Specifier = ImportDeclaration["specifiers"][number];

/**
 * Tells whether an import, or one of its specifiers, exists for types alone.
 */
export function isTypeImport(node: ImportDeclaration | Specifier): boolean {
  return "importKind" in node && node.importKind === "type";
}

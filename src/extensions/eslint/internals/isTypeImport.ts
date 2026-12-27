import type { SourceCode } from "eslint";

type ImportDeclaration = Extract<
  SourceCode["ast"]["body"][number],
  { type: "ImportDeclaration" }
>;

type Specifier = ImportDeclaration["specifiers"][number];

/**
 * Tells whether an import, or one of its specifiers, exists for types alone.
 */
export function isTypeImport(node: ImportDeclaration | Specifier): boolean {
  return "importKind" in node && node.importKind === "type";
}

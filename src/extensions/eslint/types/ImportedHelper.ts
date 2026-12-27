import type { Helper } from "#extensions/eslint/types/Helper.ts";
import type { ImportDeclaration } from "#extensions/eslint/types/ImportDeclaration.ts";

/**
 * A helper by the expression naming it in the file: `specifier` is the import it
 * goes through, `undefined` when that name is still to import.
 */
export interface ImportedHelper extends Helper {
  readonly name: string;
  readonly specifier?: ImportDeclaration["specifiers"][number];
}

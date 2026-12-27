import type { SourceCode } from "eslint";

import { insertImport } from "#extensions/eslint/internals/insertImport.ts";
import type { Edit, ImportDeclaration } from "#extensions/eslint/types";

/**
 * Imports `names`, as an import lists them, from `entry`: in `extended`,
 * an import of that entry, otherwise in the place of `emptied`, one to
 * drop, or in a new one.
 */
export function placeImport(
  sourceCode: SourceCode,
  names: string,
  entry: string,
  extended: ImportDeclaration | undefined,
  emptied: ImportDeclaration | undefined,
): Edit {
  if (extended) {
    const [, end] = sourceCode.getRange(extended.specifiers.at(-1) ?? extended);

    return { range: [end, end], text: `, ${names}` };
  }

  const declaration = `import { ${names} } from ${JSON.stringify(entry)};`;

  return emptied
    ? { range: sourceCode.getRange(emptied), text: declaration }
    : insertImport(sourceCode, declaration);
}

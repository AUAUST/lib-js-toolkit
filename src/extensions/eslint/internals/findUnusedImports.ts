import type { SourceCode } from "eslint";

import { isDropped } from "#extensions/eslint/internals/isDropped.ts";
import { listImports } from "#extensions/eslint/internals/listImports.ts";
import { listReferences } from "#extensions/eslint/internals/listReferences.ts";
import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import type { ImportDeclaration, Rewrite } from "#extensions/eslint/types";

type Specifier = ImportDeclaration["specifiers"][number];

/**
 * Finds the specifiers importing from toolkit that `rewrites`, applied together,
 * leave without a use, each with its declaration.
 */
export function findUnusedImports(
  sourceCode: SourceCode,
  rewrites: readonly Rewrite[],
): ReadonlyMap<Specifier, ImportDeclaration> {
  const edits = rewrites.flatMap((rewrite) => rewrite.edits);

  const used = new Set(
    rewrites.map(({ helper }) => {
      return helper?.specifier;
    }),
  );

  const unused = listImports(sourceCode).filter(({ specifier }) => {
    const references = listReferences(sourceCode, specifier);

    return (
      !used.has(specifier) &&
      isNonEmptyArray(references) &&
      references.every((range) => isDropped(edits, range))
    );
  });

  return new Map(
    unused.map(({ specifier, declaration }) => [specifier, declaration]),
  );
}

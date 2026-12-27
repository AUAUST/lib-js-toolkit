import type { Scope, SourceCode } from "eslint";

import { dropSpecifiers } from "#extensions/eslint/internals/dropSpecifiers.ts";
import { findExtensibleImport } from "#extensions/eslint/internals/findExtensibleImport.ts";
import { isRootExport } from "#extensions/eslint/internals/isRootExport.ts";
import { listImports } from "#extensions/eslint/internals/listImports.ts";
import { placeImport } from "#extensions/eslint/internals/placeImport.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import type {
  Edit,
  ImportDeclaration,
  ImportedHelper,
  NodeOf,
} from "#extensions/eslint/types";

type Specifier = ImportDeclaration["specifiers"][number];

type Unused = ReadonlyMap<Specifier, ImportDeclaration>;

/**
 * Finds the specifiers importing from toolkit that `edits`, dropping code, leave
 * without a use, each with its declaration.
 */
function findUnused(sourceCode: SourceCode, edits: readonly Edit[]): Unused {
  function isDropped({ identifier }: Scope.Reference): boolean {
    const [
      start,
      end,
    ] = sourceCode.getRange(identifier as NodeOf<"Identifier">);

    return edits.some(({ range }) => {
      return range[0] <= start && end <= range[1];
    });
  }

  const unused = listImports(sourceCode).filter(({ specifier }) => {
    return sourceCode.getDeclaredVariables(specifier).every((variable) => {
      return (
        isNonEmptyArray(variable.references) &&
        variable.references.every(isDropped)
      );
    });
  });

  return new Map(
    unused.map(({ specifier, declaration }) => [specifier, declaration]),
  );
}

/**
 * Imports `helper` in the place of what `unused` lets go, where it can: returns
 * the edit with the specifiers it replaces. The import of the root the file has
 * takes it when the root exports it, else its module's entry gives it.
 */
function importHelper(
  sourceCode: SourceCode,
  helper: ImportedHelper,
  unused: Unused,
): { edit: Edit; replaced: readonly Specifier[] } {
  const { entry, helper: exported, name } = helper;
  const added = name === exported ? exported : `${exported} as ${name}`;

  const root = isRootExport(exported, readHelper(helper))
    ? findExtensibleImport(sourceCode, __NAME__)
    : undefined;

  const extended = root ?? findExtensibleImport(sourceCode, entry);
  const freed = extended?.specifiers.find((node) => unused.has(node));

  if (freed) {
    return {
      edit: { range: sourceCode.getRange(freed), text: added },
      replaced: [freed],
    };
  }

  const emptied = extended
    ? undefined
    : [...unused.values()].find(({ specifiers }) => {
        return specifiers.every((specifier) => unused.has(specifier));
      });

  return {
    edit: placeImport(sourceCode, added, entry, extended, emptied),
    replaced: emptied?.specifiers ?? [],
  };
}

/**
 * Edits the imports of toolkit along with `edits`, dropping code: drops those
 * they leave unused and imports `helper`, which they use, unless the file does.
 */
export function editImports(
  sourceCode: SourceCode,
  edits: readonly Edit[],
  helper?: ImportedHelper,
): readonly Edit[] {
  const unused = findUnused(sourceCode, edits);

  const placed = helper && !helper.specifier
    ? importHelper(sourceCode, helper, unused)
    : undefined;

  const kept = new Set([helper?.specifier, ...(placed?.replaced ?? [])]);

  const dropped = [...unused].filter(([specifier]) => !kept.has(specifier));
  const specifiers = new Set(dropped.map(([specifier]) => specifier));
  const declarations = new Set(dropped.map(([, declaration]) => declaration));

  return [
    ...(placed ? [placed.edit] : []),
    ...[...declarations].flatMap((declaration) => {
      return dropSpecifiers(sourceCode, declaration, specifiers);
    }),
  ];
}

import type { Scope, SourceCode } from "eslint";

import { dropSpecifiers } from "#extensions/eslint/internals/dropSpecifiers.ts";
import { insertImport } from "#extensions/eslint/internals/insertImport.ts";
import { isTypeImport } from "#extensions/eslint/internals/isTypeImport.ts";
import { listImports } from "#extensions/eslint/internals/listImports.ts";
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
 * Finds the import of values by name from `entry` that can take another name.
 */
function findExtensible(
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

/**
 * Imports `helper` in the place of what `unused` lets go, where it can: returns
 * the edit with the specifiers it replaces.
 */
function placeImport(
  sourceCode: SourceCode,
  { helper, entry, name }: ImportedHelper,
  unused: Unused,
): { edit: Edit; replaced: readonly Specifier[] } {
  const added = name === helper ? helper : `${helper} as ${name}`;
  const extended = findExtensible(sourceCode, entry);

  if (extended) {
    const { specifiers } = extended;
    const replaced = specifiers.find((specifier) => unused.has(specifier));

    if (replaced) {
      return {
        edit: { range: sourceCode.getRange(replaced), text: added },
        replaced: [replaced],
      };
    }

    const [, end] = sourceCode.getRange(specifiers.at(-1) ?? extended);

    return {
      edit: { range: [end, end], text: `, ${added}` },
      replaced: [],
    };
  }

  const declaration = `import { ${added} } from ${JSON.stringify(entry)};`;

  const emptied = [...unused.values()].find(({ specifiers }) => {
    return specifiers.every((specifier) => unused.has(specifier));
  });

  return emptied
    ? {
        edit: { range: sourceCode.getRange(emptied), text: declaration },
        replaced: emptied.specifiers,
      }
    : { edit: insertImport(sourceCode, declaration), replaced: [] };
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
    ? placeImport(sourceCode, helper, unused)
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

import type { SourceCode } from "eslint";

import { isTypeImport } from "#extensions/eslint/internals/isTypeImport.ts";
import { readEntry } from "#extensions/eslint/internals/readEntry.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";

type ImportDeclaration = Extract<
  SourceCode["ast"]["body"][number],
  { type: "ImportDeclaration" }
>;

type Specifier = ImportDeclaration["specifiers"][number];

interface ToolkitImport {
  readonly declaration: ImportDeclaration;
  readonly specifier: Specifier;
  readonly value: unknown;
}

function readImported(specifier: Specifier, entry: object): unknown {
  switch (specifier.type) {
    case "ImportNamespaceSpecifier": {
      return entry;
    }

    case "ImportSpecifier": {
      const { imported } = specifier;

      return getOwn(
        entry,
        imported.type === "Identifier" ? imported.name : String(imported.value),
      );
    }

    default:
  }
}

/**
 * Lists what the file imports from toolkit's entries, type imports aside, each
 * specifier with the value it gives.
 */
export function listImports(sourceCode: SourceCode): readonly ToolkitImport[] {
  return sourceCode.ast.body.flatMap((declaration) => {
    if (declaration.type !== "ImportDeclaration" || isTypeImport(declaration)) {
      return [];
    }

    const entry = readEntry(declaration.source.value);

    return entry === undefined
      ? []
      : declaration.specifiers
          .filter((specifier) => !isTypeImport(specifier))
          .map((specifier) => {
            return {
              declaration,
              specifier,
              value: readImported(specifier, entry),
            };
          });
  });
}

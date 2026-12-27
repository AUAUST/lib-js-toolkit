import type { SourceCode } from "eslint";

import { isTypeImport } from "#extensions/eslint/internals/isTypeImport.ts";
import { readEntry } from "#extensions/eslint/internals/readEntry.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import type { ImportDeclaration } from "#extensions/eslint/types";

type Specifier = ImportDeclaration["specifiers"][number];

interface ToolkitImport {
  readonly declaration: ImportDeclaration;
  readonly specifier: Specifier;
  readonly value: unknown;
}

/**
 * Reads the value a specifier of `source` gives, `undefined` when unknown, as for
 * the namespace of a flat module, whose entry also holds what it does not export.
 */
function readImported(
  specifier: Specifier,
  source: unknown,
  entry: object,
): unknown {
  switch (specifier.type) {
    case "ImportNamespaceSpecifier": {
      const isFlat = source !== __NAME__ && entry === readEntry(__NAME__);

      return isFlat ? undefined : entry;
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

    const { value: source } = declaration.source;

    const entry = readEntry(source);

    return entry === undefined
      ? []
      : declaration.specifiers
          .filter((specifier) => !isTypeImport(specifier))
          .map((specifier) => {
            return {
              declaration,
              specifier,
              value: readImported(specifier, source, entry),
            };
          });
  });
}

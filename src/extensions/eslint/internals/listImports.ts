import type { SourceCode } from "eslint";

import { isTypeImport } from "#extensions/eslint/internals/isTypeImport.ts";
import { readEntry } from "#extensions/eslint/internals/readEntry.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import type { ImportDeclaration } from "#extensions/eslint/types";

type Specifier = ImportDeclaration["specifiers"][number];

interface ToolkitImport {
  readonly declaration: ImportDeclaration;
  readonly specifier: Specifier;
  readonly name: string | undefined;
  readonly value: unknown;
}

/**
 * Reads the name a specifier imports, `undefined` for a namespace or a default.
 */
function readName(specifier: Specifier): string | undefined {
  if (specifier.type !== "ImportSpecifier") {
    return;
  }

  const { imported } = specifier;

  return imported.type === "Identifier"
    ? imported.name
    : String(imported.value);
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
  const name = readName(specifier);

  if (name !== undefined) {
    return getOwn(entry, name);
  }

  const isFlat = source !== __NAME__ && entry === readEntry(__NAME__);

  return specifier.type === "ImportNamespaceSpecifier" && !isFlat
    ? entry
    : undefined;
}

/**
 * Lists what the file imports from toolkit's entries, type imports aside, each
 * specifier with the name it imports and the value it gives.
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
              name: readName(specifier),
              value: readImported(specifier, source, entry),
            };
          });
  });
}

import { findVariable } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { isTypeImport } from "#extensions/eslint/internals/isTypeImport.ts";
import { readEntry } from "#extensions/eslint/internals/readEntry.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { entries } from "#modules/object/utils/entries.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import { hasTag } from "#modules/object/utils/hasTag.ts";

type ImportDeclaration = Extract<
  SourceCode["ast"]["body"][number],
  { type: "ImportDeclaration" }
>;

type Specifier = ImportDeclaration["specifiers"][number];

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

function listNames(value: unknown, helper: unknown, name: string): string[] {
  if (value === helper) {
    return [name];
  }

  return isObject(value) && hasTag(value, "Module")
    ? entries(value).flatMap(([key, member]) => {
        return listNames(member, helper, `${name}.${key}`);
      })
    : [];
}

/**
 * Finds the shortest expression by which the file's imports already give `helper`
 * where `node` stands, however they import it: from the root or a module's entry,
 * renamed, as a shorthand or in a namespace.
 */
export function findImportedName(
  sourceCode: SourceCode,
  node: Rule.Node,
  helper: unknown,
): string | undefined {
  const scope = sourceCode.getScope(node);

  const names = sourceCode.ast.body.flatMap((statement) => {
    const entry = (
      statement.type === "ImportDeclaration" && !isTypeImport(statement)
    )
      ? readEntry(statement.source.value)
      : undefined;

    if (statement.type !== "ImportDeclaration" || entry === undefined) {
      return [];
    }

    return statement.specifiers.flatMap((specifier) => {
      const isVisible = findVariable(scope, specifier.local.name)?.defs.some(
        (definition) => definition.node === specifier,
      );

      return isVisible === true && !isTypeImport(specifier)
        ? listNames(
            readImported(specifier, entry),
            helper,
            specifier.local.name,
          )
        : [];
    });
  });

  const depthOf = (name: string) => name.split(".").length;

  return names.toSorted((a, b) => depthOf(a) - depthOf(b))[0];
}

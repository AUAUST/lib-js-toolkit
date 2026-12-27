import { findVariable } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { listImports } from "#extensions/eslint/internals/listImports.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { entries } from "#modules/object/utils/entries.ts";
import { hasTag } from "#modules/object/utils/hasTag.ts";
import type { Helper, ImportedHelper } from "#extensions/eslint/types";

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
export function findImportedHelper(
  sourceCode: SourceCode,
  node: Rule.Node,
  helper: Helper,
): ImportedHelper | undefined {
  const scope = sourceCode.getScope(node);
  const searched = readHelper(helper);

  const found = listImports(sourceCode).flatMap(({ specifier, value }) => {
    const { name: local } = specifier.local;

    const isVisible = findVariable(scope, local)?.defs.some((definition) => {
      return definition.node === specifier;
    });

    return isVisible === true
      ? listNames(value, searched, local).map((name) => {
          return {
            ...helper,
            name,
            specifier,
          };
        })
      : [];
  });

  const depthOf = ({ name }: ImportedHelper) => name.split(".").length;

  return found.toSorted((a, b) => depthOf(a) - depthOf(b))[0];
}

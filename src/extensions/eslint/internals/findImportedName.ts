import { findVariable } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { listImports } from "#extensions/eslint/internals/listImports.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { entries } from "#modules/object/utils/entries.ts";
import { hasTag } from "#modules/object/utils/hasTag.ts";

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

  const names = listImports(sourceCode).flatMap(({ specifier, value }) => {
    const { name } = specifier.local;

    const isVisible = findVariable(scope, name)?.defs.some((definition) => {
      return definition.node === specifier;
    });

    return isVisible === true ? listNames(value, helper, name) : [];
  });

  const depthOf = (name: string) => name.split(".").length;

  return names.toSorted((a, b) => depthOf(a) - depthOf(b))[0];
}

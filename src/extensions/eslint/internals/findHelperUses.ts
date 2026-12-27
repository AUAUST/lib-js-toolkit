import { getPropertyName } from "@eslint-community/eslint-utils";
import type { Rule, Scope, SourceCode } from "eslint";

import { listImports } from "#extensions/eslint/internals/listImports.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { getOwn } from "#modules/object/utils/getOwn.ts";
import { hasTag } from "#modules/object/utils/hasTag.ts";

interface HelperUse {
  readonly node: Rule.Node;
  readonly variable: Scope.Variable;
}

function findMember(
  sourceCode: SourceCode,
  node: Rule.Node,
  value: unknown,
  helper: unknown,
): Rule.Node | undefined {
  if (value === helper) {
    return node;
  }

  const { parent } = node;

  if (
    parent?.type !== "MemberExpression" ||
    parent.object !== node ||
    !isObject(value) ||
    !hasTag(value, "Module")
  ) {
    return;
  }

  const name = getPropertyName(parent, sourceCode.getScope(parent));

  return name == null
    ? undefined
    : findMember(sourceCode, parent, getOwn(value, name), helper);
}

/**
 * Finds each expression giving `helper` through the file's imports, however they
 * import it, with the variable of the import it goes through.
 */
export function findHelperUses(
  sourceCode: SourceCode,
  helper: unknown,
): readonly HelperUse[] {
  return listImports(sourceCode).flatMap(({ specifier, value }) => {
    return sourceCode.getDeclaredVariables(specifier).flatMap((variable) => {
      return variable.references.flatMap(({ identifier }) => {
        const node = findMember(
          sourceCode,
          identifier as Rule.Node,
          value,
          helper,
        );

        return node ? { node, variable } : [];
      });
    });
  });
}

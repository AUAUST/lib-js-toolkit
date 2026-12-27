import { findVariable } from "@eslint-community/eslint-utils";
import type { Rule, Scope } from "eslint";

import { isEmptyArray } from "#modules/array/guards/isEmptyArray.ts";

/**
 * Tells whether a definition is TypeScript's `declare`, which only describes a
 * value the runtime may lack.
 */
function isAmbient({ node, parent }: Scope.Definition): boolean {
  return [node, parent].some((declaration: object | null) => {
    return (
      declaration !== null &&
      "declare" in declaration &&
      declaration.declare === true
    );
  });
}

function isGlobal(variable: Scope.Variable | null): boolean {
  if (variable === null) {
    return true;
  }

  const { defs, scope } = variable;

  return isEmptyArray(defs) ? scope.type === "global" : defs.every(isAmbient);
}

/**
 * Tells whether `node` reads a global the file does not define, or anything under
 * one, by a name known or not.
 */
export function isGlobalRead(node: Rule.Node, scope: Scope.Scope): boolean {
  if (node.type === "Identifier") {
    return isGlobal(findVariable(scope, node));
  }

  if (node.type === "MemberExpression") {
    return isGlobalRead(node.object as Rule.Node, scope);
  }

  return (
    "expression" in node &&
    (node.type === "ChainExpression" || node.type.startsWith("TS")) &&
    isGlobalRead(node.expression as Rule.Node, scope)
  );
}

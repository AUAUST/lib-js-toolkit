import { findVariable, getPropertyName } from "@eslint-community/eslint-utils";
import type { Rule, Scope } from "eslint";

import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";

const globalObjects = new Set(["global", "globalThis", "self", "window"]);

function readPatternPath(
  pattern: Rule.Node,
  scope: Scope.Scope,
): string | undefined {
  const { parent } = pattern;

  if (parent?.type === "VariableDeclarator" && parent.init) {
    return readGlobalPath(parent.init as Rule.Node, scope);
  }

  if (parent?.type === "AssignmentExpression") {
    return readGlobalPath(parent.right as Rule.Node, scope);
  }

  return parent?.type === "Property"
    ? readGlobalPath(parent, scope)
    : undefined;
}

function joinPath(
  parent: string | undefined,
  name: string | null | undefined,
): string | undefined {
  if (parent === undefined || name == null) {
    return;
  }

  return parent === "" ? name : `${parent}.${name}`;
}

/**
 * Reads the dotted global path `node` names, as `Math.max` for
 * `globalThis.Math["max"]` or for the property `max` destructured from `Math`,
 * empty for the global object, `undefined` when it names no global surely.
 */
export function readGlobalPath(
  node: Rule.Node,
  scope: Scope.Scope,
): string | undefined {
  switch (node.type) {
    case "Identifier": {
      if (isNonEmptyArray(findVariable(scope, node)?.defs)) {
        return;
      }

      return globalObjects.has(node.name) ? "" : node.name;
    }

    case "MemberExpression": {
      const object = readGlobalPath(node.object as Rule.Node, scope);

      return joinPath(object, getPropertyName(node, scope));
    }

    case "Property": {
      return joinPath(
        readPatternPath(node.parent, scope),
        getPropertyName(node, scope),
      );
    }

    case "ChainExpression": {
      return readGlobalPath(node.expression as Rule.Node, scope);
    }

    default:
  }
}

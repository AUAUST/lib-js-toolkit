import type { Rule } from "eslint";

/**
 * Tells whether `node` is written to or deleted rather than read.
 */
export function isTarget(node: Rule.Node): boolean {
  const { parent } = node;

  switch (parent?.type) {
    case "AssignmentExpression":
    case "AssignmentPattern":
    case "ForInStatement":
    case "ForOfStatement": {
      return parent.left === node;
    }

    case "Property": {
      return parent.value === node && parent.parent.type === "ObjectPattern";
    }

    case "UnaryExpression": {
      return parent.operator === "delete";
    }

    case "ArrayPattern":
    case "RestElement":
    case "UpdateExpression": {
      return true;
    }

    default: {
      return false;
    }
  }
}

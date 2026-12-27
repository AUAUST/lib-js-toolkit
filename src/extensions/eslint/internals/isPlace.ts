import type { Rule } from "eslint";

import type { Place } from "#extensions/eslint/types";

function isRoot(node: Rule.Node): boolean {
  return (
    node.type === "Identifier" ||
    node.type === "ThisExpression" ||
    (node.type === "Literal" && !("regex" in node))
  );
}

/**
 * Tells whether `node` is a place.
 */
export function isPlace(node: Rule.Node): node is Place {
  return node.type === "MemberExpression"
    ? !node.computed && !node.optional && isRoot(node.object as Rule.Node)
    : isRoot(node);
}

import type { Rule } from "eslint";

/**
 * Tells whether `node` is a name or a plain member under one, which `new` or a
 * call takes without parentheses.
 */
export function isPath(node: Rule.Node): boolean {
  return node.type === "MemberExpression"
    ? !node.optional && isPath(node.object as Rule.Node)
    : node.type === "Identifier";
}

import type { Rule } from "eslint";

/**
 * Tells whether `node` is TypeScript's `value!`.
 */
export function isTypeAssertedNonNull(
  node: Rule.Node,
): node is Rule.Node & { expression: Rule.Node } {
  const { type }: { type: string } = node;

  return type === "TSNonNullExpression";
}

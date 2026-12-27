import type { Rule } from "eslint";

const operands: ReadonlySet<string> = new Set([
  "ArrayExpression",
  "AwaitExpression",
  "CallExpression",
  "ChainExpression",
  "Identifier",
  "ImportExpression",
  "Literal",
  "MemberExpression",
  "NewExpression",
  "ObjectExpression",
  "TemplateLiteral",
  "ThisExpression",
]);

/**
 * Tells whether `node` surely stands beside an operator without parentheses.
 */
export function isOperand({ type }: Rule.Node): boolean {
  return operands.has(type);
}

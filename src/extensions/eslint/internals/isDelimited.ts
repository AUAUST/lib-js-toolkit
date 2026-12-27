import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

const delimiters: ReadonlySet<string> = new Set([
  "ArrayExpression",
  "ArrowFunctionExpression",
  "AssignmentExpression",
  "ConditionalExpression",
  "ExpressionStatement",
  "IfStatement",
  "LogicalExpression",
  "Property",
  "ReturnStatement",
  "TemplateLiteral",
  "VariableDeclarator",
]);

/**
 * Tells whether an operator can surely take the place of `node` without
 * parentheses around it.
 */
export function isDelimited(sourceCode: SourceCode, node: Rule.Node): boolean {
  const { parent } = node;

  const isArgument = (
    (parent?.type === "CallExpression" || parent?.type === "NewExpression") &&
    parent.callee !== node
  );

  return (
    isArgument ||
    delimiters.has(parent?.type ?? "") ||
    isParenthesized(node, sourceCode)
  );
}

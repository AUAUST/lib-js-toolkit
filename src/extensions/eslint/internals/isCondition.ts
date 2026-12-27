import type { Rule, Scope, SourceCode } from "eslint";

const comparisons: ReadonlySet<string> = new Set([
  "!=",
  "!==",
  "==",
  "===",
  "in",
  "instanceof",
]);

/**
 * Tells whether a constant holding `node` is a condition where it is read, as
 * TypeScript then narrows by `node` itself.
 */
function isAliased(
  sourceCode: SourceCode,
  node: Rule.Node & { type: "VariableDeclarator" },
): boolean {
  const [
    variable,
  ]: readonly Scope.Variable[] = sourceCode.getDeclaredVariables(node);

  return variable?.references.some(({ identifier, init }) => {
    return init !== true && isCondition(sourceCode, identifier as Rule.Node);
  });
}

/**
 * Tells whether the code run after `node` may depend on its value, so that
 * TypeScript may narrow by it, as in `if (node) {}` or `node === 1 && other`.
 */
export function isCondition(sourceCode: SourceCode, node: Rule.Node): boolean {
  const { parent } = node;

  switch (parent?.type) {
    case "IfStatement":
    case "ConditionalExpression":
    case "WhileStatement":
    case "DoWhileStatement":
    case "ForStatement": {
      return (
        parent.test === node ||
        (parent.type === "ConditionalExpression" &&
          isCondition(sourceCode, parent))
      );
    }

    case "SwitchStatement": {
      return parent.discriminant === node;
    }

    case "SwitchCase": {
      return parent.test === node;
    }

    case "LogicalExpression": {
      return (
        (parent.left === node &&
          (parent.operator === "&&" ||
            node.type === "BinaryExpression" ||
            node.type === "UnaryExpression")) ||
        isCondition(sourceCode, parent)
      );
    }

    case "UnaryExpression": {
      return (
        (parent.operator === "!" || parent.operator === "typeof") &&
        isCondition(sourceCode, parent)
      );
    }

    case "BinaryExpression": {
      return (
        comparisons.has(parent.operator) && isCondition(sourceCode, parent)
      );
    }

    case "VariableDeclarator": {
      return parent.init === node && isAliased(sourceCode, parent);
    }

    case "CallExpression": {
      return (
        parent.callee !== node && parent.parent.type === "ExpressionStatement"
      );
    }

    case "AssignmentExpression":
    case "ChainExpression":
    case "SequenceExpression": {
      return isCondition(sourceCode, parent);
    }

    default: {
      return (
        parent?.type.startsWith("TS") === true &&
        isCondition(sourceCode, parent)
      );
    }
  }
}

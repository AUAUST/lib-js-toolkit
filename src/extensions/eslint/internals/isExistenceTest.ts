import type { Rule } from "eslint";

function isNullish(node: { readonly type: string }): boolean {
  return (
    ("name" in node && node.name === "undefined") ||
    ("raw" in node && node.raw === "null")
  );
}

/**
 * Tells whether `node` is read only to learn whether it exists, as in
 * `typeof node`, `if (node) {}`, `node ?? other` or `node?.()`.
 */
export function isExistenceTest(node: Rule.Node): boolean {
  const { parent } = node;

  switch (parent?.type) {
    case "UnaryExpression": {
      return parent.operator === "typeof" || parent.operator === "!";
    }

    case "BinaryExpression": {
      const other = parent.left === node ? parent.right : parent.left;

      return /^[!=]==?$/u.test(parent.operator) && isNullish(other);
    }

    case "LogicalExpression": {
      return (
        parent.left === node ||
        (parent.operator !== "??" && isExistenceTest(parent))
      );
    }

    case "IfStatement":
    case "ConditionalExpression":
    case "WhileStatement":
    case "DoWhileStatement":
    case "ForStatement": {
      return parent.test === node;
    }

    case "CallExpression": {
      return parent.optional && parent.callee === node;
    }

    case "ChainExpression": {
      return isExistenceTest(parent);
    }

    default: {
      return parent?.type.startsWith("TS") === true && isExistenceTest(parent);
    }
  }
}

import type { Rule } from "eslint";

import type { NodeOf } from "#extensions/eslint/types";

/**
 * Tells whether the value of `node` is, or may be, written in place, so that a
 * constant type is inferred for it where one is asked for.
 */
function isLiteral(node: Rule.Node): boolean {
  switch (node.type) {
    case "ArrayExpression":
    case "Literal":
    case "ObjectExpression":
    case "TemplateLiteral": {
      return true;
    }

    case "UnaryExpression": {
      return isLiteral(node.argument as Rule.Node);
    }

    case "ConditionalExpression": {
      return [node.consequent, node.alternate].some((branch) => {
        return isLiteral(branch as Rule.Node);
      });
    }

    case "LogicalExpression": {
      return [node.left, node.right].some((operand) => {
        return isLiteral(operand as Rule.Node);
      });
    }

    default: {
      return false;
    }
  }
}

/**
 * Tells whether `call` takes a literal, by itself or as an item of an array
 * written in the call, itself inferred alike whether constant or not.
 */
export function passesLiteral({
  arguments: values,
}: NodeOf<"CallExpression">): boolean {
  return values
    .flatMap((value) => {
      return value.type === "ArrayExpression" ? value.elements : [value];
    })
    .some((value) => {
      return (
        value !== null &&
        isLiteral(
          (value.type === "SpreadElement"
            ? value.argument
            : value) as Rule.Node,
        )
      );
    });
}

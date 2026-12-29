import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { isPath } from "#extensions/eslint/internals/isPath.ts";
import { readSpan } from "#extensions/eslint/internals/readSpan.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { isEmptyArray } from "#modules/array/guards/isEmptyArray.ts";
import type { NodeOf, ReplacedUse } from "#extensions/eslint/types";

type Call = NodeOf<"CallExpression">;

/**
 * Reads a call standing as a statement with the statement replacing it,
 * `undefined` for an expression or where the class of the error is unknown.
 */
export function readThrow(
  sourceCode: SourceCode,
  node: Call,
  factory: Call,
): ReplacedUse | undefined {
  const [thrown, ...args] = factory.arguments;

  if (
    thrown === undefined ||
    thrown.type === "SpreadElement" ||
    node.parent.type !== "ExpressionStatement" ||
    isParenthesized(node, sourceCode)
  ) {
    return;
  }

  const errorClass = thrown as Rule.Node;
  const [start, end] = sourceCode.getRange(node);
  const span = isEmptyArray(args) ? [end, end] : readSpan(sourceCode, args);
  const [argsStart, argsEnd] = span;

  const isBare = isPath(errorClass) || isParenthesized(errorClass, sourceCode);

  return {
    node,
    isDropIn: (
      isEmptyArray(node.arguments) &&
      readTypeArguments(sourceCode, factory) === undefined
    ),
    rewrite: {
      edits: [
        ...replaceAround(
          sourceCode,
          [start, argsStart],
          errorClass,
          isBare ? "throw new " : "throw new (",
          isBare ? "(" : ")(",
        ),
        { range: [argsEnd, end], text: ")" },
      ],
    },
  };
}

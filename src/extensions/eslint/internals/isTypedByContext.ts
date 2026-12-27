import type { ParserServicesWithTypeInformation } from "@typescript-eslint/parser";
import type { Rule } from "eslint";
import type { Expression, Type, TypeChecker } from "typescript";

import type { NodeOf } from "#extensions/eslint/types";

const fixedResults: ReadonlySet<string> = new Set([
  "BinaryExpression",
  "Identifier",
  "MemberExpression",
  "UnaryExpression",
]);

/**
 * Tells whether `node` is a function written in place whose result may take its
 * type from what is expected of it.
 */
function isAdaptable(node: Rule.Node): boolean {
  return (
    node.type === "FunctionExpression" ||
    (node.type === "ArrowFunctionExpression" &&
      !fixedResults.has(node.body.type))
  );
}

/**
 * Tells whether expecting `type` changes no type written for it.
 */
function isNeutral(checker: TypeChecker, type: Type | undefined): boolean {
  return [
    checker.getAnyType(),
    checker.getUnknownType(),
    checker.getStringType(),
    checker.getNumberType(),
    checker.getBooleanType(),
  ].some((neutral) => neutral === type);
}

/**
 * Tells whether a function `call` takes may be typed by what the code around
 * expects of the call's result, which a helper may not pass on.
 */
export function isTypedByContext(
  { esTreeNodeToTSNodeMap, program }: ParserServicesWithTypeInformation,
  call: NodeOf<"CallExpression">,
): boolean {
  if (!call.arguments.some((node) => isAdaptable(node as Rule.Node))) {
    return false;
  }

  const checker = program.getTypeChecker();

  const expected = checker.getContextualType(
    esTreeNodeToTSNodeMap.get(call as never) as Expression,
  );

  if (expected === undefined) {
    return false;
  }

  const type = checker.getBaseConstraintOfType(expected) ?? expected;

  return (
    !isNeutral(checker, type) && !isNeutral(checker, type.getNumberIndexType())
  );
}

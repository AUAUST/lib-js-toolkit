import type { Rule } from "eslint";

import type { NodeOf } from "#extensions/eslint/types";

/**
 * Reads the only expression a function evaluates, as its body or in a lone
 * `statement`, `undefined` when it does more.
 */
export function readOnlyExpression(
  { body }: NodeOf<"ArrowFunctionExpression" | "FunctionExpression">,
  statement: "ExpressionStatement" | "ReturnStatement",
): Rule.Node | undefined {
  if (body.type !== "BlockStatement") {
    return body as Rule.Node;
  }

  const [only, ...others] = body.body;

  if (only?.type !== statement || others.length > 0) {
    return;
  }

  const expression = "expression" in only ? only.expression : only.argument;

  return (expression ?? undefined) as Rule.Node | undefined;
}

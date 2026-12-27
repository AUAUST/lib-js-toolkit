import type { Rule } from "eslint";

import type { NodeOf } from "#extensions/eslint/types";

/**
 * Reads the argument a call is given alone, `undefined` when it is given none,
 * more than one or a spread.
 */
export function readOnlyArgument({
  arguments: [argument, ...others],
}: Pick<NodeOf<"CallExpression" | "NewExpression">, "arguments">):
  Rule.Node | undefined {
  return argument?.type === "SpreadElement" || others.length > 0
    ? undefined
    : (argument as Rule.Node | undefined);
}

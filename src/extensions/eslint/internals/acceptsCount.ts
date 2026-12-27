import type { NodeOf } from "#extensions/eslint/types";
import type { Signature } from "#extensions/relations/types";

/**
 * Tells whether a helper called as `signature` states takes as many arguments as
 * `values` shows, after `leading` others.
 */
export function acceptsCount(
  { minimum, maximum }: Signature,
  values: NodeOf<"CallExpression">["arguments"],
  leading = 0,
): boolean {
  const shown = values.filter(({ type }) => type !== "SpreadElement");
  const count = shown.length + leading;

  const isBounded = shown.length === values.length
    ? maximum === null || count <= maximum
    : maximum === null;

  return count >= minimum && isBounded;
}

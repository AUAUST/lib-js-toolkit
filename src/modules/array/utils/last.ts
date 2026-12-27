import type { Maybe } from "#types";

/**
 * Returns the last item of an array, or `undefined` when it is empty; a hole
 * reads as `undefined`. A nullish array returns `undefined`.
 *
 * @pure
 * @native nullsafe Array.prototype.at(-1)
 */
export function last<Items extends readonly unknown[]>(
  array: Maybe<Items>,
): Items[number] | undefined {
  return array?.at(-1);
}

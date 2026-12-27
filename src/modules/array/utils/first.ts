import type { Maybe } from "#types";

/**
 * Returns the first item of an array, or `undefined` when it is empty; a hole
 * reads as `undefined`. A nullish array returns `undefined`.
 *
 * @pure
 * @native nullsafe Array.prototype.at(0)
 */
export function first<Items extends readonly unknown[]>(
  array: Maybe<Items>,
): Items[number] | undefined {
  return array?.at(0);
}

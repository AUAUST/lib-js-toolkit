import { addIfAbsent } from "#modules/setlike/utils/addIfAbsent.ts";
import type { Maybe } from "#types";

/**
 * Returns a new array of the items an array holds more than once, each one time
 * in the order of their first repeats, compared by SameValueZero; holes are
 * skipped. A nullish array returns `undefined`.
 *
 * @pure
 */
export function duplicates<Items extends readonly unknown[]>(
  array: Items,
): Items[number][];
export function duplicates<Items extends readonly unknown[]>(
  array: Maybe<Items>,
): Items[number][] | undefined;
export function duplicates(
  array: Maybe<readonly unknown[]>,
): unknown[] | undefined {
  if (array == null) {
    return;
  }

  const seen = new Set<unknown>();
  const repeated = new Set<unknown>();

  return array.filter((item) => {
    return !addIfAbsent(seen, item) && addIfAbsent(repeated, item);
  });
}

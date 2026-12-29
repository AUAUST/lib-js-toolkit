import { retain } from "#modules/array/utils/retain.ts";
import { addIfAbsent } from "#modules/setlike/utils/addIfAbsent.ts";
import type { Maybe } from "#types";

/**
 * Removes the repeated items of an array in place, keeping each first occurrence
 * in order, compared by SameValueZero so `NaN` matches `NaN`; holes are dropped.
 * Returns the same array. A nullish array returns `undefined`.
 *
 * @throws {TypeError} when the array is neither nullish nor an array.
 * @confined
 */
export function deduplicate<Item>(array: Item[]): Item[];
export function deduplicate<Item>(array: Maybe<Item[]>): Item[] | undefined;
export function deduplicate(array: Maybe<unknown[]>): unknown[] | undefined {
  if (array == null) {
    return;
  }

  const seen = new Set<unknown>();

  return retain(array, (item) => addIfAbsent(seen, item));
}

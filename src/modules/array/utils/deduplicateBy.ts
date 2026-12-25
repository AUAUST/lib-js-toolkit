import { assertArray } from "#modules/array/internals/assertArray.ts";
import { uniqueBy } from "#modules/iterable/utils/uniqueBy.ts";
import type { Maybe } from "#types";

/**
 * Keeps in place the first item per key, as `iterable.uniqueBy` reads
 * keys; holes read as `undefined`. Returns the same array. A nullish array
 * returns `undefined`.
 *
 * @throws {TypeError} when the keyer is neither a function nor a property key.
 * @confined
 */
export function deduplicateBy<Item>(
  array: Item[],
  keyer: ((value: Item, index: number) => unknown) | keyof Item,
): Item[];
export function deduplicateBy<Item>(
  array: Maybe<Item[]>,
  keyer: ((value: Item, index: number) => unknown) | keyof Item,
): Item[] | undefined;
export function deduplicateBy(
  array: Maybe<Record<PropertyKey, unknown>[]>,
  keyer: ((value: unknown, index: number) => unknown) | PropertyKey,
): unknown[] | undefined {
  if (array == null) {
    return;
  }

  assertArray(array);

  let length = 0;

  for (const item of uniqueBy(array, keyer)) {
    array[length++] = item;
  }

  array.length = length;

  return array;
}

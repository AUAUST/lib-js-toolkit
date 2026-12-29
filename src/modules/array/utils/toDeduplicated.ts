import { asArray } from "#modules/array/utils/asArray.ts";
import type { Maybe } from "#types";

/**
 * Copies the distinct items of any iterable but a string once into a new array,
 * keeping each first occurrence in order, compared by SameValueZero so `NaN`
 * matches `NaN`; holes are skipped. A nullish iterable returns `undefined`.
 *
 * @throws {TypeError} when the iterable is a string or is not iterable.
 * @pure
 */
export function toDeduplicated<Items extends readonly unknown[]>(
  iterable: Items,
): Items[number][];
export function toDeduplicated<Item>(iterable: Iterable<Item> & object): Item[];
export function toDeduplicated<Items extends readonly unknown[]>(
  iterable: Maybe<Items>,
): Items[number][] | undefined;
export function toDeduplicated<Item>(
  iterable: Maybe<Iterable<Item> & object>,
): Item[] | undefined;
export function toDeduplicated(
  iterable: Maybe<Iterable<unknown> & object>,
): unknown[] | undefined {
  if (iterable == null) {
    return;
  }

  const seen = new Set<unknown>();
  const distinct: unknown[] = [];

  const items = asArray(iterable);

  for (let index = 0; index < items.length; index++) {
    if (!(index in items)) {
      continue;
    }

    const item = items[index];

    if (seen.size < seen.add(item).size) {
      distinct.push(item);
    }
  }

  return distinct;
}

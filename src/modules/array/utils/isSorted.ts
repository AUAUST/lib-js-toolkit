import { compareStringForms } from "#modules/array/internals/compareStringForms.ts";
import { resolveComparator } from "#modules/array/internals/resolveComparator.ts";
import { isNotUndefined } from "#modules/guard/guards/isNotUndefined.ts";
import { isNaN } from "#modules/number/guards/isNaN.ts";
import type { Comparator, SortOptions } from "#modules/array/types";
import type { Maybe } from "#types";

function isOrdered<Item>(
  left: Item,
  right: Item,
  comparator: Comparator<Item>,
): boolean {
  if (!isNotUndefined(right)) {
    return true;
  }

  if (!isNotUndefined(left)) {
    return false;
  }

  const order = comparator(left, right);

  return order <= 0 || isNaN(order);
}

/**
 * Checks whether an array is in the order `Array.prototype.sort` would give it
 * with the same comparator: by default ascending by the items' string forms,
 * compared by UTF-16 code units. `undefined` items and holes come last and
 * never reach the comparator. An empty array is sorted; a nullish array returns
 * `undefined`. `reverse` checks the order `sort` gives with it.
 *
 * @throws {TypeError} when compared by string forms and an item is a symbol.
 * @pure
 */
export function isSorted<Item>(
  array: readonly Item[],
  comparator?: Comparator<Item>,
  options?: SortOptions,
): boolean;
export function isSorted(
  array: readonly unknown[],
  options: SortOptions,
): boolean;
export function isSorted<Item>(
  array: Maybe<readonly Item[]>,
  comparator?: Comparator<Item>,
  options?: SortOptions,
): boolean | undefined;
export function isSorted(
  array: Maybe<readonly unknown[]>,
  options: SortOptions,
): boolean | undefined;
export function isSorted<Item>(
  array: Maybe<readonly Item[]>,
  comparatorOrOptions?: Comparator<Item> | SortOptions,
  options?: SortOptions,
): boolean | undefined {
  if (array == null) {
    return;
  }

  const comparator = (
    resolveComparator(comparatorOrOptions, options) ?? compareStringForms
  );

  for (let index = 1; index < array.length; index++) {
    if (!isOrdered(array[index - 1], array[index], comparator)) {
      return false;
    }
  }

  return true;
}

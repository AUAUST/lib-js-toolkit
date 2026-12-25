import { assertArray } from "#modules/array/internals/assertArray.ts";
import { isFunction } from "#modules/function/guards/isFunction.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import type { Maybe } from "#types";

/**
 * Removes in place the items of an array the predicate accepts, keeping the
 * others in order; the predicate receives each item with its original index,
 * and holes are dropped. Returns the removed items in a new array. A nullish
 * array returns `undefined`.
 *
 * @throws {TypeError} when the predicate is not a function.
 * @confined
 */
export function pullBy<Item>(
  array: Item[],
  predicate: (value: Item, index: number) => unknown,
): Item[];
export function pullBy<Item>(
  array: Maybe<Item[]>,
  predicate: (value: Item, index: number) => unknown,
): Item[] | undefined;
export function pullBy(
  array: Maybe<unknown[]>,
  predicate: (value: unknown, index: number) => unknown,
): unknown[] | undefined {
  if (array == null) {
    return;
  }

  assertArray(array);

  if (!isFunction(predicate)) {
    throw new TypeError("Expected a predicate function.");
  }

  const removed: unknown[] = [];

  let length = 0;

  for (let index = 0; index < array.length; index++) {
    if (!hasOwn(array, index)) {
      continue;
    }

    const value = array[index];

    if (predicate(value, index)) {
      removed.push(value);
    } else {
      array[length++] = value;
    }
  }

  array.length = length;

  return removed;
}

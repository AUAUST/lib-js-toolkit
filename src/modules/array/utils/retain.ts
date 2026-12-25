import { assertArray } from "#modules/array/internals/assertArray.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import type { BivariantTypeGuard, Maybe } from "#types";

/**
 * Keeps in place the items of an array the predicate accepts, in order, and
 * returns the array; the mutating counterpart of `filter`. The predicate receives
 * each item with its index, and a type predicate narrows the returned array. A
 * property name instead keeps the items whose member is truthy, calling it when
 * it is a method; a union item type accepts only a name every member has. Holes
 * are dropped without calling the predicate. A nullish array returns `undefined`.
 *
 * @throws {TypeError} when the predicate is neither a function nor a property key.
 * @confined
 */
export function retain<Items extends unknown[], Output extends Items[number]>(
  array: Items,
  predicate: (value: NoInfer<Items[number]>, index: number) => value is Output,
): Output[];
export function retain<Items extends unknown[], Guarded>(
  array: Items,
  predicate: BivariantTypeGuard<Guarded>,
): Extract<Items[number], Guarded>[];
export function retain<Items extends unknown[]>(
  array: Items,
  predicate:
    ((value: Items[number], index: number) => unknown) | keyof Items[number],
): Items;
export function retain<Items extends unknown[], Output extends Items[number]>(
  array: Maybe<Items>,
  predicate: (value: NoInfer<Items[number]>, index: number) => value is Output,
): Output[] | undefined;
export function retain<Items extends unknown[], Guarded>(
  array: Maybe<Items>,
  predicate: BivariantTypeGuard<Guarded>,
): Extract<Items[number], Guarded>[] | undefined;
export function retain<Items extends unknown[]>(
  array: Maybe<Items>,
  predicate:
    ((value: Items[number], index: number) => unknown) | keyof Items[number],
): Items | undefined;
export function retain(
  array: Maybe<unknown[]>,
  predicate: ((value: unknown, index: number) => unknown) | PropertyKey,
): unknown[] | undefined {
  if (array == null) {
    return;
  }

  assertArray(array);

  return compact(array, toMemberReader(predicate));
}

function compact<Item>(
  array: Item[],
  predicate: (value: Item, index: number) => unknown,
): Item[] {
  let pointer = 0;

  for (let index = 0; index < array.length; index++) {
    if (!hasOwn(array, index)) {
      continue;
    }

    const value = array[index];

    if (predicate(value, index)) {
      array[pointer++] = value;
    }
  }

  array.length = pointer;

  return array;
}

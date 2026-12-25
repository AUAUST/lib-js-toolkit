import { createFirstSeen } from "#modules/array/internals/createFirstSeen.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import type { Maybe } from "#types";

/**
 * Returns a new array of the first item repeating each key an earlier item
 * has, in order, one per key, compared by SameValueZero; holes are skipped.
 * The keyer receives each item with its index; a property name instead keys
 * each item by that member, calling it when it is a method. A nullish array
 * returns `undefined`.
 *
 * @throws {TypeError} when the keyer is neither a function nor a property key.
 * @pure
 */
export function duplicatesBy<Items extends readonly unknown[]>(
  array: Items,
  keyer:
    ((value: Items[number], index: number) => unknown) | keyof Items[number],
): Items[number][];
export function duplicatesBy<Items extends readonly unknown[]>(
  array: Maybe<Items>,
  keyer:
    ((value: Items[number], index: number) => unknown) | keyof Items[number],
): Items[number][] | undefined;
export function duplicatesBy(
  array: Maybe<readonly unknown[]>,
  keyer: ((value: unknown, index: number) => unknown) | PropertyKey,
): unknown[] | undefined {
  if (array == null) {
    return;
  }

  const keyOf = toMemberReader(keyer);
  const isFirst = createFirstSeen();
  const isFirstRepeat = createFirstSeen();

  return array.filter((item, index) => {
    const key = keyOf(item, index);

    return !isFirst(key) && isFirstRepeat(key);
  });
}

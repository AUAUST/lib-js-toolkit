import { createFirstSeen } from "#modules/array/internals/createFirstSeen.ts";
import { retain } from "#modules/array/utils/retain.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import type { Maybe } from "#types";

/**
 * Keeps in place the first item per key, as `iterable.uniqueBy` reads keys; holes
 * are dropped. Returns the same array. A nullish array returns `undefined`.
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
  array: Maybe<unknown[]>,
  keyer: ((value: unknown, index: number) => unknown) | PropertyKey,
): unknown[] | undefined {
  if (array == null) {
    return;
  }

  const read = toMemberReader(keyer);
  const isFirst = createFirstSeen();

  return retain(array, (item, index) => isFirst(read(item, index)));
}

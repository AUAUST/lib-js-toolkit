import { assertChunkSize } from "#modules/internal/utils/assertChunkSize.ts";
import type { Maybe } from "#types";

/**
 * Splits the items into new arrays of `size` items; the last one holds the
 * remainder. Never mutates the source. A nullish array returns `undefined`.
 *
 * @throws {RangeError} when the size is not a positive safe integer.
 * @pure
 */
export function chunk<Item>(array: readonly Item[], size: number): Item[][];
export function chunk(array: null | undefined, size: number): undefined;
export function chunk<Item>(
  array: Maybe<readonly Item[]>,
  size: number,
): Item[][] | undefined;
export function chunk<Item>(
  array: Maybe<readonly Item[]>,
  size: number,
): Item[][] | undefined {
  assertChunkSize(size);

  if (array == null) {
    return;
  }

  const chunks: Item[][] = [];

  for (let index = 0; index < array.length; index += size) {
    chunks.push(array.slice(index, index + size));
  }

  return chunks;
}

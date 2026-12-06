import { assertNonStringIterable } from "#modules/array/internals/assertNonStringIterable.ts";
import { from } from "#modules/array/utils/from.ts";

/**
 * @throws {TypeError} when the iterable is a string or is not iterable.
 * @pure
 */
export function copyIterable<Item>(iterable: Iterable<Item> & object): Item[] {
  assertNonStringIterable(iterable);

  return from(iterable);
}

import { toCollapsed } from "#modules/array/utils/toCollapsed.ts";
import { min } from "#modules/math/utils/min.ts";
import { isSafeInteger } from "#modules/number/guards/isSafeInteger.ts";
import { randomInteger } from "#modules/random/utils/randomInteger.ts";
import type { Maybe } from "#types";

/**
 * Returns the items at `count` distinct random positions, in draw order, drawing
 * from `random.randomInteger`; holes are skipped. A `count` past the number of
 * items returns every item. Any other iterable but a string is copied once first.
 * A nullish iterable returns `undefined` before `count` is checked.
 *
 * @throws {TypeError} when the iterable is a string or is not iterable.
 * @throws {RangeError} when `count` is negative or not an integer.
 * @observing
 */
export function sample<Items extends readonly unknown[]>(
  iterable: Items,
  count: number,
): Items[number][];
export function sample<Item>(
  iterable: Iterable<Item> & object,
  count: number,
): Item[];
export function sample<Items extends readonly unknown[]>(
  iterable: Maybe<Items>,
  count: number,
): Items[number][] | undefined;
export function sample<Item>(
  iterable: Maybe<Iterable<Item> & object>,
  count: number,
): Item[] | undefined;
export function sample(
  iterable: Maybe<Iterable<unknown> & object>,
  count: number,
): unknown[] | undefined {
  if (iterable == null) {
    return;
  }

  if (!isSafeInteger(count) || count < 0) {
    throw new RangeError("Count must be a non-negative safe integer.");
  }

  const drawn = toCollapsed(iterable);
  const size = min(count, drawn.length);

  for (let index = 0; index < size; index++) {
    const target = randomInteger(index, drawn.length - 1);
    const item = drawn[target];

    drawn[target] = drawn[index];
    drawn[index] = item;
  }

  drawn.length = size;

  return drawn;
}

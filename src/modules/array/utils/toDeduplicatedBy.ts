import { assertNonStringIterable } from "#modules/array/internals/assertNonStringIterable.ts";
import { from } from "#modules/array/utils/from.ts";
import { uniqueBy } from "#modules/iterable/utils/uniqueBy.ts";
import type { Maybe } from "#types";

/**
 * Copies the first item per key of any iterable but a string into a new array,
 * as `deduplicateBy` keeps them. A nullish iterable returns `undefined`.
 *
 * @throws {TypeError} when the iterable is a string or is not iterable, or the
 * keyer is neither a function nor a property key.
 * @pure
 */
export function toDeduplicatedBy<Items extends readonly unknown[]>(
  iterable: Items,
  keyer:
    ((value: Items[number], index: number) => unknown) | keyof Items[number],
): Items[number][];
export function toDeduplicatedBy<Item>(
  iterable: Iterable<Item> & object,
  keyer: ((value: Item, index: number) => unknown) | keyof Item,
): Item[];
export function toDeduplicatedBy<Items extends readonly unknown[]>(
  iterable: Maybe<Items>,
  keyer:
    ((value: Items[number], index: number) => unknown) | keyof Items[number],
): Items[number][] | undefined;
export function toDeduplicatedBy<Item>(
  iterable: Maybe<Iterable<Item> & object>,
  keyer: ((value: Item, index: number) => unknown) | keyof Item,
): Item[] | undefined;
export function toDeduplicatedBy(
  iterable: Maybe<Iterable<Record<PropertyKey, unknown>> & object>,
  keyer: ((value: unknown, index: number) => unknown) | PropertyKey,
): unknown[] | undefined {
  if (iterable == null) {
    return;
  }

  assertNonStringIterable(iterable);

  return from(uniqueBy(iterable, keyer));
}

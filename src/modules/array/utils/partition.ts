import { asArray } from "#modules/array/utils/asArray.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import type { BivariantTypeGuard, Maybe } from "#types";

/**
 * Splits an array into new arrays of the items the predicate accepts and the
 * rest, in order, skipping holes and taking `filter`'s predicate forms; copies
 * another iterable first. A nullish iterable returns `undefined`.
 *
 * @throws {TypeError} when the iterable is a string or is not iterable, or the
 * predicate is neither a function nor a property key.
 * @pure
 */
export function partition<
  Items extends readonly unknown[],
  Output extends Items[number],
>(
  iterable: Items,
  predicate: (value: NoInfer<Items[number]>, index: number) => value is Output,
): [Output[], Exclude<Items[number], Output>[]];
export function partition<Items extends readonly unknown[], Guarded>(
  iterable: Items,
  predicate: BivariantTypeGuard<Guarded>,
): [Extract<Items[number], Guarded>[], Exclude<Items[number], Guarded>[]];
export function partition<Items extends readonly unknown[]>(
  iterable: Items,
  predicate:
    ((value: Items[number], index: number) => unknown) | keyof Items[number],
): [Items[number][], Items[number][]];
export function partition<Item, Output extends Item>(
  iterable: Iterable<Item> & object,
  predicate: (value: NoInfer<Item>, index: number) => value is Output,
): [Output[], Exclude<Item, Output>[]];
export function partition<Item, Guarded>(
  iterable: Iterable<Item> & object,
  predicate: BivariantTypeGuard<Guarded>,
): [Extract<Item, Guarded>[], Exclude<Item, Guarded>[]];
export function partition<Item>(
  iterable: Iterable<Item> & object,
  predicate: ((value: Item, index: number) => unknown) | keyof Item,
): [Item[], Item[]];
export function partition<
  Items extends readonly unknown[],
  Output extends Items[number],
>(
  iterable: Maybe<Items>,
  predicate: (value: NoInfer<Items[number]>, index: number) => value is Output,
): [Output[], Exclude<Items[number], Output>[]] | undefined;
export function partition<Items extends readonly unknown[], Guarded>(
  iterable: Maybe<Items>,
  predicate: BivariantTypeGuard<Guarded>,
):
  | [Extract<Items[number], Guarded>[], Exclude<Items[number], Guarded>[]]
  | undefined;
export function partition<Items extends readonly unknown[]>(
  iterable: Maybe<Items>,
  predicate:
    ((value: Items[number], index: number) => unknown) | keyof Items[number],
): [Items[number][], Items[number][]] | undefined;
export function partition<Item, Output extends Item>(
  iterable: Maybe<Iterable<Item> & object>,
  predicate: (value: NoInfer<Item>, index: number) => value is Output,
): [Output[], Exclude<Item, Output>[]] | undefined;
export function partition<Item, Guarded>(
  iterable: Maybe<Iterable<Item> & object>,
  predicate: BivariantTypeGuard<Guarded>,
): [Extract<Item, Guarded>[], Exclude<Item, Guarded>[]] | undefined;
export function partition<Item>(
  iterable: Maybe<Iterable<Item> & object>,
  predicate: ((value: Item, index: number) => unknown) | keyof Item,
): [Item[], Item[]] | undefined;
export function partition(
  iterable: Maybe<Iterable<unknown> & object>,
  predicate: ((value: unknown, index: number) => unknown) | PropertyKey,
): [unknown[], unknown[]] | undefined {
  if (iterable == null) {
    return;
  }

  const accepts = toMemberReader(predicate);
  const accepted: unknown[] = [];
  const rejected: unknown[] = [];

  const items = asArray(iterable);

  for (let index = 0; index < items.length; index++) {
    if (!(index in items)) {
      continue;
    }

    const item = items[index];

    (accepts(item, index) ? accepted : rejected).push(item);
  }

  return [accepted, rejected];
}

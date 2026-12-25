import { compareStringForms } from "#modules/array/internals/compareStringForms.ts";
import { resolveComparator } from "#modules/array/internals/resolveComparator.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import type { Comparator, SortOptions } from "#modules/array/types";

interface KeyedItem {
  readonly key: unknown;
  readonly item: unknown;
}

/**
 * Returns the items, iterated once, in a new array sorted by the key each resolves
 * to once, `undefined` and `null` keys next in source order, never reaching the
 * comparator, then `undefined` items, as `Array.prototype.sort` places them. An
 * array's holes iterate as `undefined` items.
 *
 * @pure
 */
export function sortItemsBy(
  items: Iterable<unknown>,
  key: PropertyKey | ((value: unknown) => unknown),
  comparatorOrOptions: Comparator<unknown> | SortOptions | undefined,
  options: SortOptions | undefined,
): unknown[] {
  const read = toMemberReader(key);
  const keyed: KeyedItem[] = [];
  const unkeyed: unknown[] = [];

  let undefinedCount = 0;

  for (const item of items) {
    if (item === undefined) {
      undefinedCount++;

      continue;
    }

    const resolved = read(item);

    if (resolved == null) {
      unkeyed.push(item);
    } else {
      keyed.push({ key: resolved, item });
    }
  }

  const comparator = (
    resolveComparator(comparatorOrOptions, options) ?? compareStringForms
  );

  keyed.sort((left, right) => {
    return comparator(left.key, right.key);
  });

  const sorted: unknown[] = [];

  for (const { item } of keyed) {
    sorted.push(item);
  }

  for (const item of unkeyed) {
    sorted.push(item);
  }

  for (let index = 0; index < undefinedCount; index++) {
    sorted.push(undefined);
  }

  return sorted;
}

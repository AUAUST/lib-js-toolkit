import { compareStringForms } from "#modules/array/internals/compareStringForms.ts";
import { resolveComparator } from "#modules/array/internals/resolveComparator.ts";
import { isFunction } from "#modules/function/guards/isFunction.ts";
import { memberValue } from "#modules/general/utils/memberValue.ts";
import { isNotUndefined } from "#modules/guard/guards/isNotUndefined.ts";
import { isUndefined } from "#modules/guard/guards/isUndefined.ts";
import type { Comparator } from "#modules/array/types/Comparator.ts";
import type { SortOptions } from "#modules/array/types/SortOptions.ts";

interface KeyedItem<Item> {
  readonly key: unknown;
  readonly item: Item;
}

/**
 * Returns the items in a new array sorted by the key each resolves to once,
 * `undefined` and `null` keys next in source order, never reaching the comparator,
 * then `undefined` items, as `Array.prototype.sort` places them. Holes are left
 * out, so the result is shorter than `items` by their count.
 *
 * @pure
 */
export function sortItemsBy<Item extends Record<PropertyKey, unknown>>(
  items: readonly (Item | undefined)[],
  key: PropertyKey | ((value: Item) => unknown),
  comparatorOrOptions: Comparator<unknown> | SortOptions | undefined,
  options: SortOptions | undefined,
): (Item | undefined)[] {
  const keyed: KeyedItem<Item>[] = [];
  const unkeyed: Item[] = [];
  const undefinedItems = items.filter(isUndefined);

  for (const item of items.filter(isNotUndefined)) {
    const resolved = isFunction(key) ? key(item) : memberValue(item, key);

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

  return [
    ...keyed.map(({ item }) => {
      return item;
    }),
    ...unkeyed,
    ...undefinedItems,
  ];
}

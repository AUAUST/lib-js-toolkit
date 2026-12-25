import { asArray } from "#modules/array/utils/asArray.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import type { MemberValue } from "#modules/general/utils/memberValue.ts";
import type { Maybe } from "#types";

/**
 * `groupBy` into a new `Map`, which keeps any key as is, compared by
 * SameValueZero. A property name keys each item by that member, calling a method.
 * Holes are skipped. A nullish array returns `undefined`.
 *
 * @throws {TypeError} when the array is not iterable or the keyer is neither a
 * function nor a property key.
 * @pure
 * @native variant Map.groupBy
 */
export function groupByToMap<Items extends readonly unknown[], Key>(
  array: Items,
  keyer: (value: Items[number], index: number) => Key,
): Map<Key, Items[number][]>;
export function groupByToMap<
  Items extends readonly unknown[],
  const Name extends keyof Items[number],
>(
  array: Items,
  property: Name,
): Map<MemberValue<Items[number], Name>, Items[number][]>;
export function groupByToMap<Items extends readonly unknown[], Key>(
  array: Maybe<Items>,
  keyer: (value: Items[number], index: number) => Key,
): Map<Key, Items[number][]> | undefined;
export function groupByToMap<
  Items extends readonly unknown[],
  const Name extends keyof Items[number],
>(
  array: Maybe<Items>,
  property: Name,
): Map<MemberValue<Items[number], Name>, Items[number][]> | undefined;
export function groupByToMap(
  array: Maybe<readonly unknown[]>,
  keyer: ((value: unknown, index: number) => unknown) | PropertyKey,
): Map<unknown, unknown[]> | undefined {
  if (array == null) {
    return;
  }

  const keyOf = toMemberReader(keyer);
  const groups = new Map<unknown, unknown[]>();

  const items = asArray(array);

  for (let index = 0; index < items.length; index++) {
    if (!(index in items)) {
      continue;
    }

    const item = items[index];

    const key = keyOf(item, index);
    const group = groups.get(key);

    if (group === undefined) {
      groups.set(key, [item]);
    } else {
      group.push(item);
    }
  }

  return groups;
}

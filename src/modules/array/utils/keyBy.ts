import { asArray } from "#modules/array/utils/asArray.ts";
import { toKeyer } from "#modules/internal/utils/toKeyer.ts";
import { create } from "#modules/object/utils/create.ts";
import type { MemberValue } from "#modules/general/utils/memberValue.ts";
import type { Maybe } from "#types";

/**
 * Indexes the items of an array in a new null-prototype record under the key
 * the keyer returns for each item with its index, a later item replacing an
 * earlier one with the same key; any key, `"__proto__"` included, becomes an own
 * property; holes are skipped. A property name instead keys each item by that
 * member, calling it when it is a method and converting a non-key result to a
 * string. A nullish array returns `undefined`.
 *
 * @throws {TypeError} when the array is not iterable or the keyer is neither a
 * function nor a property key.
 * @pure
 */
export function keyBy<
  Items extends readonly unknown[],
  Key extends PropertyKey,
>(
  array: Items,
  keyer: (value: Items[number], index: number) => Key,
): Partial<Record<Key, Items[number]>>;
export function keyBy<
  Items extends readonly unknown[],
  const Name extends keyof Items[number],
>(
  array: Items,
  property: Name,
): Partial<
  Record<Extract<MemberValue<Items[number], Name>, PropertyKey>, Items[number]>
>;
export function keyBy<
  Items extends readonly unknown[],
  Key extends PropertyKey,
>(
  array: Maybe<Items>,
  keyer: (value: Items[number], index: number) => Key,
): Partial<Record<Key, Items[number]>> | undefined;
export function keyBy<
  Items extends readonly unknown[],
  const Name extends keyof Items[number],
>(
  array: Maybe<Items>,
  property: Name,
):
  | Partial<
      Record<
        Extract<MemberValue<Items[number], Name>, PropertyKey>,
        Items[number]
      >
    >
  | undefined;
export function keyBy(
  array: Maybe<readonly unknown[]>,
  keyer: ((value: unknown, index: number) => PropertyKey) | PropertyKey,
): Record<PropertyKey, unknown> | undefined {
  if (array == null) {
    return;
  }

  const keyOf = toKeyer(keyer);
  const record = create(null);

  const items = asArray(array);

  for (let index = 0; index < items.length; index++) {
    if (!(index in items)) {
      continue;
    }

    const item = items[index];

    record[keyOf(item, index)] = item;
  }

  return record;
}

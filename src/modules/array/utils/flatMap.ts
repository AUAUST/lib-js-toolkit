import { asArray } from "#modules/array/utils/asArray.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import type { MemberValue } from "#modules/general/utils/memberValue.ts";
import type { Maybe } from "#types";

type FlattenedMember<Value> = Value extends readonly (infer Item)[]
  ? Item
  : Value;

/**
 * Maps each item of an array, passing it with its index, and flattens each array
 * result by one level into a new array; other results, iterables included, are
 * kept as items. A property name instead maps each item to its member, calling
 * it when it is a method. Any other iterable but a string is copied once first.
 * A nullish iterable returns `undefined`.
 *
 * @throws {TypeError} when the iterable is a string or is not iterable, or the
 * mapper is neither a function nor a property key.
 * @pure
 * @native nullsafe Array.prototype.flatMap
 */
export function flatMap<Items extends readonly unknown[], Output>(
  iterable: Items,
  mapper: (value: Items[number], index: number) => Output | readonly Output[],
): Output[];
export function flatMap<
  Items extends readonly unknown[],
  const Name extends keyof Items[number],
>(
  iterable: Items,
  property: Name,
): FlattenedMember<MemberValue<Items[number], Name>>[];
export function flatMap<Item, Output>(
  iterable: Iterable<Item> & object,
  mapper: (value: Item, index: number) => Output | readonly Output[],
): Output[];
export function flatMap<Item, const Name extends keyof Item>(
  iterable: Iterable<Item> & object,
  property: Name,
): FlattenedMember<MemberValue<Item, Name>>[];
export function flatMap<Items extends readonly unknown[], Output>(
  iterable: Maybe<Items>,
  mapper: (value: Items[number], index: number) => Output | readonly Output[],
): Output[] | undefined;
export function flatMap<
  Items extends readonly unknown[],
  const Name extends keyof Items[number],
>(
  iterable: Maybe<Items>,
  property: Name,
): FlattenedMember<MemberValue<Items[number], Name>>[] | undefined;
export function flatMap<Item, Output>(
  iterable: Maybe<Iterable<Item> & object>,
  mapper: (value: Item, index: number) => Output | readonly Output[],
): Output[] | undefined;
export function flatMap<Item, const Name extends keyof Item>(
  iterable: Maybe<Iterable<Item> & object>,
  property: Name,
): FlattenedMember<MemberValue<Item, Name>>[] | undefined;
export function flatMap(
  iterable: Maybe<Iterable<unknown> & object>,
  mapper: ((value: unknown, index: number) => unknown) | PropertyKey,
): unknown[] | undefined {
  if (iterable == null) {
    return;
  }

  const array = asArray(iterable);

  const mapItem = toMemberReader(mapper);

  return array.flatMap((item, index) => mapItem(item, index));
}

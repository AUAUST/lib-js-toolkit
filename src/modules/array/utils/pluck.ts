import { asArray } from "#modules/array/utils/asArray.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import type { MemberValue } from "#modules/general/utils/memberValue.ts";
import type { Maybe } from "#types";

/**
 * Reads the named member of each item of an array into a new array of the same
 * length, calling it when it is a method; holes stay holes. Any other iterable
 * but a string is copied once first. A union item type accepts only a name every
 * member has. A nullish iterable returns `undefined`.
 *
 * @throws {TypeError} when the iterable is a string or is not iterable, or the
 * property is not a property key.
 * @pure
 */
export function pluck<
  Items extends readonly unknown[],
  const Name extends keyof Items[number],
>(
  iterable: Items,
  property: Name,
): {
  -readonly [Index in keyof Items]: MemberValue<Items[number], Name>;
};
export function pluck<Item, const Name extends keyof Item>(
  iterable: Iterable<Item> & object,
  property: Name,
): MemberValue<Item, Name>[];
export function pluck<
  Items extends readonly unknown[],
  const Name extends keyof Items[number],
>(
  iterable: Maybe<Items>,
  property: Name,
):
  | {
      -readonly [Index in keyof Items]: MemberValue<Items[number], Name>;
    }
  | undefined;
export function pluck<Item, const Name extends keyof Item>(
  iterable: Maybe<Iterable<Item> & object>,
  property: Name,
): MemberValue<Item, Name>[] | undefined;
export function pluck(
  iterable: Maybe<Iterable<unknown> & object>,
  property: PropertyKey,
): unknown[] | undefined {
  if (iterable == null) {
    return;
  }

  if (!isPropertyKey(property)) {
    throw new TypeError("Expected a property name.");
  }

  return asArray(iterable).map(toMemberReader(property));
}

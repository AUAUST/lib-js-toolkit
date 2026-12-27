import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import type { MemberValue } from "#modules/general/utils/memberValue.ts";
import type { Maybe } from "#types";

/**
 * `groupBy` into a new `Map`, which keeps any key as is, compared by
 * SameValueZero. A property name keys each value by that member, calling a
 * method. A nullish source returns `undefined`.
 *
 * @throws {TypeError} when the source is not iterable or the keyer is neither a
 * function nor a property key.
 * @pure
 * @native nullsafe Map.groupBy
 */
export function groupByToMap<Input, Key>(
  iterable: Iterable<Input>,
  keyer: (value: Input, index: number) => Key,
): Map<Key, Input[]>;
export function groupByToMap<Input, const Name extends keyof Input>(
  iterable: Iterable<Input>,
  property: Name,
): Map<MemberValue<Input, Name>, Input[]>;
export function groupByToMap<Input, Key>(
  iterable: Maybe<Iterable<Input>>,
  keyer: (value: Input, index: number) => Key,
): Map<Key, Input[]> | undefined;
export function groupByToMap<Input, const Name extends keyof Input>(
  iterable: Maybe<Iterable<Input>>,
  property: Name,
): Map<MemberValue<Input, Name>, Input[]> | undefined;
export function groupByToMap(
  iterable: Maybe<Iterable<unknown>>,
  keyer: ((value: unknown, index: number) => unknown) | PropertyKey,
): Map<unknown, unknown[]> | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  const keyOf = toMemberReader(keyer);
  const groups = new Map<unknown, unknown[]>();

  let index = 0;

  for (const value of iterable) {
    const key = keyOf(value, index++);
    const group = groups.get(key);

    if (group === undefined) {
      groups.set(key, [value]);
    } else {
      group.push(value);
    }
  }

  return groups;
}

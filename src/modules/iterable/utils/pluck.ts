import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import { map } from "#modules/iterable/utils/map.ts";
import type { MemberValue } from "#modules/general/utils/memberValue.ts";
import type { Maybe } from "#types";

/**
 * Lazily reads the named member of each value of an iterable, calling it when it
 * is a method; returns a new single-use iterator and never mutates the source.
 * A union value type accepts only a name every member has. The source is read
 * lazily: changes made to it before a value is pulled are visible. A nullish
 * source returns `undefined`.
 *
 * @throws {TypeError} at call time when the source is not iterable or the
 * property is not a property key.
 * @pure
 */
export function pluck<Input, const Name extends keyof Input>(
  iterable: Iterable<Input>,
  property: Name,
): IteratorObject<MemberValue<Input, Name>, undefined>;
export function pluck<Input, const Name extends keyof Input>(
  iterable: Maybe<Iterable<Input>>,
  property: Name,
): IteratorObject<MemberValue<Input, Name>, undefined> | undefined;
export function pluck(
  iterable: Maybe<Iterable<unknown>>,
  property: PropertyKey,
): IteratorObject<unknown, undefined> | undefined {
  if (iterable == null) {
    return;
  }

  if (!isPropertyKey(property)) {
    throw new TypeError("Expected a property name.");
  }

  return map(iterable, toMemberReader(property));
}

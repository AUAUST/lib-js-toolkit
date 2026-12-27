import { isCallableMember } from "#modules/function/guards/isCallableMember.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import { isFlattenable } from "#modules/iterable/internals/isFlattenable.ts";
import type { MemberValue } from "#modules/general/utils/memberValue.ts";
import type { Maybe } from "#types";

type FlattenedMember<Value> = Value extends string
  ? Value
  : Value extends
        | Iterable<infer Item, unknown, undefined>
        | Iterator<infer Item, unknown, undefined>
    ? Item
    : Value;

/**
 * Lazily maps each value of an iterable, passing it with its index, and yields the
 * values of each mapped iterable or iterator in turn, or the mapped value itself
 * when it is neither, strings included. A property name instead maps each value to
 * its member, calling it when it is a method. Returns a new single-use iterator
 * and never mutates the source. The source is read lazily: changes made to it
 * before a value is pulled are visible. A nullish source returns `undefined`.
 *
 * @throws {TypeError} at call time when the source is not iterable or the mapper
 * is neither a function nor a property key.
 * @pure
 * @native variant Iterator.prototype.flatMap
 */
export function flatMap<Input, Output>(
  iterable: Iterable<Input>,
  mapper: (
    value: Input,
    index: number,
  ) =>
    | Output
    | Iterable<Output, unknown, undefined>
    | Iterator<Output, unknown, undefined>,
): IteratorObject<Output, undefined>;
export function flatMap<Input, const Name extends keyof Input>(
  iterable: Iterable<Input>,
  property: Name,
): IteratorObject<FlattenedMember<MemberValue<Input, Name>>, undefined>;
export function flatMap<Input, Output>(
  iterable: Maybe<Iterable<Input>>,
  mapper: (
    value: Input,
    index: number,
  ) =>
    | Output
    | Iterable<Output, unknown, undefined>
    | Iterator<Output, unknown, undefined>,
): IteratorObject<Output, undefined> | undefined;
export function flatMap<Input, const Name extends keyof Input>(
  iterable: Maybe<Iterable<Input>>,
  property: Name,
):
  | IteratorObject<FlattenedMember<MemberValue<Input, Name>>, undefined>
  | undefined;
export function flatMap(
  iterable: Maybe<Iterable<unknown>>,
  mapper: ((value: unknown, index: number) => unknown) | PropertyKey,
): IteratorObject<unknown, undefined> | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  return flatMapped(iterable, toMemberReader(mapper));
}

function* flatMapped(
  iterable: Iterable<unknown>,
  mapper: (value: unknown, index: number) => unknown,
): Generator<unknown, undefined, undefined> {
  let index = 0;

  for (const value of iterable) {
    const inner = mapper(value, index++);

    if (isFlattenable(inner)) {
      yield* inner;
    } else if (isCallableMember(inner, "next")) {
      yield* {
        [Symbol.iterator]: () => {
          return inner as Iterator<unknown>;
        },
      };
    } else {
      yield inner;
    }
  }
}

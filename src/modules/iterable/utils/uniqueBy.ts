import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import { addIfAbsent } from "#modules/setlike/utils/addIfAbsent.ts";
import type { Maybe } from "#types";

/**
 * Lazily yields the first value per key: the keyer's result or the named member,
 * a method called. Keys of any kind compare by SameValueZero. A nullish source
 * returns `undefined`.
 *
 * @throws {TypeError} at call time when the source is not iterable or the keyer
 * is neither a function nor a property key.
 * @pure
 */
export function uniqueBy<Input>(
  iterable: Iterable<Input>,
  keyer: ((value: Input, index: number) => unknown) | keyof Input,
): IteratorObject<Input, undefined>;
export function uniqueBy<Input>(
  iterable: Maybe<Iterable<Input>>,
  keyer: ((value: Input, index: number) => unknown) | keyof Input,
): IteratorObject<Input, undefined> | undefined;
export function uniqueBy(
  iterable: Maybe<Iterable<unknown>>,
  keyer: ((value: unknown, index: number) => unknown) | PropertyKey,
): IteratorObject<unknown, undefined> | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  return uniqueValuesBy(iterable, toMemberReader(keyer));
}

function* uniqueValuesBy<Input>(
  iterable: Iterable<Input>,
  keyOf: (value: Input, index: number) => unknown,
): Generator<Input, undefined, unknown> {
  const seen = new Set<unknown>();

  let index = 0;

  for (const value of iterable) {
    const key = keyOf(value, index++);

    if (addIfAbsent(seen, key)) {
      yield value;
    }
  }
}

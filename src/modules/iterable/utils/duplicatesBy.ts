import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import { addIfAbsent } from "#modules/setlike/utils/addIfAbsent.ts";
import type { Maybe } from "#types";

/**
 * Lazily yields the first value repeating each key an earlier value has, one per
 * key, compared by SameValueZero. The keyer receives each value with its index;
 * a property name instead keys each value by that member, calling it when it is
 * a method. A nullish source returns `undefined`.
 *
 * @throws {TypeError} when the source is not iterable or the keyer is neither a
 * function nor a property key.
 * @pure
 */
export function duplicatesBy<Input>(
  iterable: Iterable<Input>,
  keyer: ((value: Input, index: number) => unknown) | keyof Input,
): IteratorObject<Input, undefined>;
export function duplicatesBy<Input>(
  iterable: Maybe<Iterable<Input>>,
  keyer: ((value: Input, index: number) => unknown) | keyof Input,
): IteratorObject<Input, undefined> | undefined;
export function duplicatesBy(
  iterable: Maybe<Iterable<unknown>>,
  keyer: ((value: unknown, index: number) => unknown) | PropertyKey,
): IteratorObject<unknown, undefined> | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  return duplicateValuesBy(iterable, toMemberReader(keyer));
}

function* duplicateValuesBy<Input>(
  iterable: Iterable<Input>,
  keyOf: (value: Input, index: number) => unknown,
): Generator<Input, undefined, unknown> {
  const seen = new Set<unknown>();
  const repeated = new Set<unknown>();

  let index = 0;

  for (const value of iterable) {
    const key = keyOf(value, index++);

    if (!addIfAbsent(seen, key) && addIfAbsent(repeated, key)) {
      yield value;
    }
  }
}

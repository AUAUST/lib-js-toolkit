import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import type { BivariantTypeGuard, Maybe } from "#types";

/**
 * Returns the first value of an iterable the predicate accepts, or `undefined`
 * when none does, reading no further and closing the source once found. The
 * predicate receives each value with its index; a type predicate narrows the
 * result. A property name instead accepts the first value whose member is truthy,
 * calling it when it is a method; a union value type accepts only a name every
 * member has. A nullish source returns `undefined`.
 *
 * @throws {TypeError} when the source is not iterable or the predicate is neither
 * a function nor a property key.
 * @pure
 * @native nullsafe Iterator.prototype.find
 */
export function find<Input, Output extends Input>(
  iterable: Maybe<Iterable<Input>>,
  predicate: (value: NoInfer<Input>, index: number) => value is Output,
): Output | undefined;
export function find<Input, Guarded>(
  iterable: Maybe<Iterable<Input>>,
  predicate: BivariantTypeGuard<Guarded>,
): Extract<Input, Guarded> | undefined;
export function find<Input>(
  iterable: Maybe<Iterable<Input>>,
  predicate: ((value: Input, index: number) => unknown) | keyof Input,
): Input | undefined;
export function find(
  iterable: Maybe<Iterable<unknown>>,
  predicate: ((value: unknown, index: number) => unknown) | PropertyKey,
): unknown {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  return findValue(iterable, toMemberReader(predicate));
}

function findValue<Input>(
  iterable: Iterable<Input>,
  predicate: (value: Input, index: number) => unknown,
): Input | undefined {
  let index = 0;

  for (const value of iterable) {
    if (predicate(value, index++)) {
      return value;
    }
  }
}

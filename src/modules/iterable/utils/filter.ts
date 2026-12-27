import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import type { BivariantTypeGuard, Maybe } from "#types";

/**
 * Lazily keeps the values of an iterable the predicate accepts; returns a new
 * single-use iterator and never mutates the source. The predicate receives each
 * value with its index among the values read, kept or not; a type predicate
 * narrows the result. A property name instead keeps the values whose member is
 * truthy, calling it when it is a method; a union value type accepts only a name
 * every member has. The source is read lazily: changes made to it before a value
 * is pulled are visible. A nullish source returns `undefined`.
 *
 * @throws {TypeError} at call time when the source is not iterable or the
 * predicate is neither a function nor a property key.
 * @pure
 * @native variant Iterator.prototype.filter
 */
export function filter<Input, Output extends Input>(
  iterable: Iterable<Input>,
  predicate: (value: NoInfer<Input>, index: number) => value is Output,
): IteratorObject<Output, undefined>;
export function filter<Input, Guarded>(
  iterable: Iterable<Input>,
  predicate: BivariantTypeGuard<Guarded>,
): IteratorObject<Extract<Input, Guarded>, undefined>;
export function filter<Input>(
  iterable: Iterable<Input>,
  predicate: ((value: Input, index: number) => unknown) | keyof Input,
): IteratorObject<Input, undefined>;
export function filter<Input, Output extends Input>(
  iterable: Maybe<Iterable<Input>>,
  predicate: (value: NoInfer<Input>, index: number) => value is Output,
): IteratorObject<Output, undefined> | undefined;
export function filter<Input, Guarded>(
  iterable: Maybe<Iterable<Input>>,
  predicate: BivariantTypeGuard<Guarded>,
): IteratorObject<Extract<Input, Guarded>, undefined> | undefined;
export function filter<Input>(
  iterable: Maybe<Iterable<Input>>,
  predicate: ((value: Input, index: number) => unknown) | keyof Input,
): IteratorObject<Input, undefined> | undefined;
export function filter(
  iterable: Maybe<Iterable<unknown>>,
  predicate: ((value: unknown, index: number) => unknown) | PropertyKey,
): IteratorObject<unknown, undefined> | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  return filtered(iterable, toMemberReader(predicate));
}

function* filtered<Input>(
  iterable: Iterable<Input>,
  predicate: (value: Input, index: number) => unknown,
): Generator<Input, undefined, unknown> {
  let index = 0;

  for (const value of iterable) {
    if (predicate(value, index++)) {
      yield value;
    }
  }
}

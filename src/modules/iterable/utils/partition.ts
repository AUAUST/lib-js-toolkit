import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import type { BivariantTypeGuard, Maybe } from "#types";

/**
 * Splits an iterable, read whole, into new arrays of the values the predicate
 * accepts and the rest, in order, taking `filter`'s predicate forms. A nullish
 * source returns `undefined`.
 *
 * @throws {TypeError} when the source is not iterable or the predicate is neither
 * a function nor a property key.
 * @pure
 */
export function partition<Input, Output extends Input>(
  iterable: Iterable<Input>,
  predicate: (value: NoInfer<Input>, index: number) => value is Output,
): [Output[], Exclude<Input, Output>[]];
export function partition<Input, Guarded>(
  iterable: Iterable<Input>,
  predicate: BivariantTypeGuard<Guarded>,
): [Extract<Input, Guarded>[], Exclude<Input, Guarded>[]];
export function partition<Input>(
  iterable: Iterable<Input>,
  predicate: ((value: Input, index: number) => unknown) | keyof Input,
): [Input[], Input[]];
export function partition<Input, Output extends Input>(
  iterable: Maybe<Iterable<Input>>,
  predicate: (value: NoInfer<Input>, index: number) => value is Output,
): [Output[], Exclude<Input, Output>[]] | undefined;
export function partition<Input, Guarded>(
  iterable: Maybe<Iterable<Input>>,
  predicate: BivariantTypeGuard<Guarded>,
): [Extract<Input, Guarded>[], Exclude<Input, Guarded>[]] | undefined;
export function partition<Input>(
  iterable: Maybe<Iterable<Input>>,
  predicate: ((value: Input, index: number) => unknown) | keyof Input,
): [Input[], Input[]] | undefined;
export function partition(
  iterable: Maybe<Iterable<unknown>>,
  predicate: ((value: unknown, index: number) => unknown) | PropertyKey,
): [unknown[], unknown[]] | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  return split(iterable, toMemberReader(predicate));
}

function split<Input>(
  iterable: Iterable<Input>,
  predicate: (value: Input, index: number) => unknown,
): [Input[], Input[]] {
  const accepted: Input[] = [];
  const rejected: Input[] = [];

  let index = 0;

  for (const value of iterable) {
    (predicate(value, index++) ? accepted : rejected).push(value);
  }

  return [accepted, rejected];
}

import { identity } from "#modules/general/utils/identity.ts";
import { duplicatesBy } from "#modules/iterable/utils/duplicatesBy.ts";
import type { Maybe } from "#types";

/**
 * Lazily yields the values an iterable yields more than once, each one time at its
 * first repeat, compared by SameValueZero. A nullish source returns `undefined`.
 *
 * @throws {TypeError} when the source is not iterable.
 * @pure
 */
export function duplicates<Input>(
  iterable: Iterable<Input>,
): IteratorObject<Input, undefined>;
export function duplicates<Input>(
  iterable: Maybe<Iterable<Input>>,
): IteratorObject<Input, undefined> | undefined;
export function duplicates(
  iterable: Maybe<Iterable<unknown>>,
): IteratorObject<unknown, undefined> | undefined {
  return duplicatesBy(iterable, identity);
}

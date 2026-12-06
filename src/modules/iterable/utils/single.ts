import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import type { Maybe } from "#types";

/**
 * Returns the only value of an iterable, reading at most two values and closing
 * the source. A nullish source returns `undefined`.
 *
 * @throws {TypeError} when the source is not iterable.
 * @throws {RangeError} when the source yields no value or several.
 * @pure
 */
export function single<Input>(iterable: Iterable<Input>): Input;
export function single<Input>(
  iterable: Maybe<Iterable<Input>>,
): Input | undefined;
export function single(iterable: Maybe<Iterable<unknown>>): unknown {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  let found = false;
  let result: unknown;

  for (const value of iterable) {
    if (found) {
      throw new RangeError("Expected exactly one value, found several.");
    }

    found = true;
    result = value;
  }

  if (!found) {
    throw new RangeError("Expected exactly one value, found none.");
  }

  return result;
}

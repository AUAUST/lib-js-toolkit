import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import type { Maybe } from "#types";

/**
 * Returns the only value of an iterable, or `undefined` when it yields none or
 * several, reading at most two values and closing the source. A nullish source
 * returns `undefined`.
 *
 * @throws {TypeError} when the source is not iterable.
 * @pure
 */
export function only<Input>(
  iterable: Maybe<Iterable<Input>>,
): Input | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  let found = false;
  let result: Input | undefined;

  for (const value of iterable) {
    if (found) {
      return;
    }

    found = true;
    result = value;
  }

  return result;
}

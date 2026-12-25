import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import { isString } from "#modules/string/guards/isString.ts";

/**
 * @throws {TypeError} when the iterable is a string or is not iterable.
 * @pure
 */
export function assertNonStringIterable(iterable: object): void {
  if (isString(iterable)) {
    throw new TypeError("Expected a non-string iterable.");
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }
}

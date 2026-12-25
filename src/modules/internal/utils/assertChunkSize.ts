import { isSafeInteger } from "#modules/number/guards/isSafeInteger.ts";

/**
 * Checks the size of the parts a `chunk` helper makes.
 *
 * @throws {RangeError} when the size is not a positive safe integer.
 * @pure
 */
export function assertChunkSize(size: number): void {
  if (!isSafeInteger(size) || size < 1) {
    throw new RangeError("A chunk size must be a positive safe integer.");
  }
}

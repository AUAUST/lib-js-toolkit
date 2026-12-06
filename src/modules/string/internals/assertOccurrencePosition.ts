import { isInteger } from "#modules/number/guards/isInteger.ts";

/**
 * Asserts the occurrence position is an integer.
 *
 * @throws {RangeError} When the occurrence position is not an integer.
 * @pure
 */
export function assertOccurrencePosition(position: number): void {
  if (!isInteger(position)) {
    throw new RangeError("An occurrence position must be an integer.");
  }
}

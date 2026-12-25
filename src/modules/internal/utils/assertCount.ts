import { isSafeInteger } from "#modules/number/guards/isSafeInteger.ts";

/**
 * Checks a number of things to count, its message naming it by `subject`.
 *
 * @throws {RangeError} when the count is not a non-negative safe integer.
 * @pure
 */
export function assertCount(count: number, subject = "A count"): void {
  if (!isSafeInteger(count) || count < 0) {
    throw new RangeError(`${subject} must be a non-negative safe integer.`);
  }
}

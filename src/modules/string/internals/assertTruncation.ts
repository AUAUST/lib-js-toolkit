import { assertCount } from "#modules/internal/utils/assertCount.ts";

/**
 * Checks the arguments of `truncateStart` and `truncateEnd`.
 *
 * @throws {RangeError} when the length is not a non-negative safe integer, or a
 * non-empty ellipsis is not shorter than it.
 * @pure
 */
export function assertTruncation(length: number, ellipsis: string): void {
  assertCount(length, "A truncation length");

  const ellipsisLength = [...ellipsis].length;

  if (ellipsisLength > 0 && ellipsisLength >= length) {
    throw new RangeError(
      "An ellipsis must be shorter than the truncation length.",
    );
  }
}

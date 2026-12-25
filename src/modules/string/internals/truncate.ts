import { join } from "#modules/array/utils/join.ts";
import { assertTruncation } from "#modules/string/internals/assertTruncation.ts";
import type { Maybe } from "#types";

/**
 * Shortens the string to `length` code points by cutting the given side, replacing
 * the cut part with `ellipsis`. A string within the length is returned unchanged;
 * a nullish string returns `undefined`.
 *
 * @throws {RangeError} when the length is not a non-negative safe integer, or a
 * non-empty ellipsis is not shorter than it.
 * @pure
 */
export function truncate(
  string: Maybe<string>,
  length: number,
  ellipsis: string,
  side: "end" | "start",
): string | undefined {
  assertTruncation(length, ellipsis);

  if (string == null) {
    return;
  }

  if (string.length <= length) {
    return string;
  }

  const codePoints = [...string];

  if (codePoints.length <= length) {
    return string;
  }

  const kept = length - [...ellipsis].length;

  return side === "start"
    ? ellipsis + join(codePoints.slice(codePoints.length - kept), "")
    : join(codePoints.slice(0, kept), "") + ellipsis;
}

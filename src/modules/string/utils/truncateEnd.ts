import { truncate } from "#modules/string/internals/truncate.ts";
import type { Maybe } from "#types";

/**
 * Shortens the string to `length` code points by cutting its end, replacing the
 * cut part with `ellipsis`. A string within the length is returned unchanged. A
 * nullish string returns `undefined`.
 *
 * @throws {RangeError} when the length is not a non-negative safe integer, or a
 * non-empty ellipsis is not shorter than it.
 * @pure
 */
export function truncateEnd(
  string: string,
  length: number,
  ellipsis?: string,
): string;
export function truncateEnd(
  string: null | undefined,
  length: number,
  ellipsis?: string,
): undefined;
export function truncateEnd(
  string: Maybe<string>,
  length: number,
  ellipsis?: string,
): string | undefined;
export function truncateEnd(
  string: Maybe<string>,
  length: number,
  ellipsis = "",
): string | undefined {
  return truncate(string, length, ellipsis, "end");
}

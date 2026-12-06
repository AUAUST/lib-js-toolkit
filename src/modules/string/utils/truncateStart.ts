import { truncate } from "#modules/string/internals/truncate.ts";
import type { Maybe } from "#types";

/**
 * Shortens the string to `length` code points by cutting its start, replacing the
 * cut part with `ellipsis`. A string within the length is returned unchanged. A
 * nullish string returns `undefined`.
 *
 * @throws {RangeError} when the length is not a non-negative safe integer, or a
 * non-empty ellipsis is not shorter than it.
 * @pure
 */
export function truncateStart(
  string: string,
  length: number,
  ellipsis?: string,
): string;
export function truncateStart(
  string: null | undefined,
  length: number,
  ellipsis?: string,
): undefined;
export function truncateStart(
  string: Maybe<string>,
  length: number,
  ellipsis?: string,
): string | undefined;
export function truncateStart(
  string: Maybe<string>,
  length: number,
  ellipsis = "",
): string | undefined {
  return truncate(string, length, ellipsis, "start");
}

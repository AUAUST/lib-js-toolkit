import { assertOccurrencePosition } from "#modules/string/internals/assertOccurrencePosition.ts";
import { nthIndexOf } from "#modules/string/utils/nthIndexOf.ts";
import type { Maybe } from "#types";

/**
 * Splits the string around the needle's occurrence at the zero-based position,
 * located as `nthIndexOf` does; the part after it is `undefined` when that
 * occurrence does not exist and `""` when it ends the string. A nullish string
 * returns `undefined`.
 *
 * @throws {RangeError} when the position is not an integer.
 * @pure
 */
export function splitNth(
  string: string,
  needle: string,
  position: number,
): [string, string | undefined];
export function splitNth(
  string: null | undefined,
  needle: string,
  position: number,
): undefined;
export function splitNth(
  string: Maybe<string>,
  needle: string,
  position: number,
): [string, string | undefined] | undefined;
export function splitNth(
  string: Maybe<string>,
  needle: string,
  position: number,
): [string, string | undefined] | undefined {
  assertOccurrencePosition(position);

  if (string == null) {
    return;
  }

  const index = nthIndexOf(string, needle, position);

  return index === -1
    ? [string, undefined]
    : [string.slice(0, index), string.slice(index + needle.length)];
}

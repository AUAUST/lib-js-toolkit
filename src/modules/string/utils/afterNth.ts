import { assertOccurrencePosition } from "#modules/string/internals/assertOccurrencePosition.ts";
import { nthIndexOf } from "#modules/string/utils/nthIndexOf.ts";
import type { Maybe } from "#types";

/**
 * Returns the part of the string after the needle's occurrence at the zero-based
 * position, located as `nthIndexOf` does, or `undefined` when that occurrence
 * does not exist. A nullish string returns `undefined`.
 *
 * @throws {RangeError} when the position is not an integer.
 * @pure
 */
export function afterNth(
  string: string,
  needle: string,
  position: number,
): string | undefined;
export function afterNth(
  string: null | undefined,
  needle: string,
  position: number,
): undefined;
export function afterNth(
  string: Maybe<string>,
  needle: string,
  position: number,
): string | undefined;
export function afterNth(
  string: Maybe<string>,
  needle: string,
  position: number,
): string | undefined {
  assertOccurrencePosition(position);

  if (string == null) {
    return;
  }

  const index = nthIndexOf(string, needle, position);

  return index === -1 ? undefined : string.slice(index + needle.length);
}

import { join } from "#modules/array/utils/join.ts";
import { assertChunkSize } from "#modules/internal/utils/assertChunkSize.ts";
import type { Maybe } from "#types";

/**
 * Splits the string into parts of `size` code points; the last part holds the
 * remainder. A nullish string returns `undefined`.
 *
 * @throws {RangeError} when the size is not a positive safe integer.
 * @pure
 */
export function chunk(string: string, size: number): string[];
export function chunk(string: null | undefined, size: number): undefined;
export function chunk(
  string: Maybe<string>,
  size: number,
): string[] | undefined;
export function chunk(
  string: Maybe<string>,
  size: number,
): string[] | undefined {
  assertChunkSize(size);

  if (string == null) {
    return;
  }

  const codePoints = [...string];
  const chunks: string[] = [];

  for (let index = 0; index < codePoints.length; index += size) {
    chunks.push(join(codePoints.slice(index, index + size), ""));
  }

  return chunks;
}

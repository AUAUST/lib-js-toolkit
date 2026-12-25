import { isArray } from "#modules/array/guards/isArray.ts";

/**
 * Rejects a subject the types already exclude, before a helper reads
 * or changes it.
 *
 * @throws {TypeError} When `candidate` is not an array.
 */
export function assertArray(candidate: unknown): void {
  if (!isArray(candidate)) {
    throw new TypeError("Expected an array.");
  }
}

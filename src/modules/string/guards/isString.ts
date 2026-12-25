/**
 * Checks for a primitive string; `String` objects fail.
 *
 * @pure
 */
export function isString(candidate: unknown): candidate is string {
  return typeof candidate === "string";
}

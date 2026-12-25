/**
 * Checks for a primitive boolean; `Boolean` objects fail.
 *
 * @pure
 */
export function isBoolean(candidate: unknown): candidate is boolean {
  return typeof candidate === "boolean";
}

/**
 * Checks for a primitive number, `NaN` and infinities included; `Number`
 * objects fail.
 *
 * @pure
 */
export function isNumber(candidate: unknown): candidate is number {
  return typeof candidate === "number";
}

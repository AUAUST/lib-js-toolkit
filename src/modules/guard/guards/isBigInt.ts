/**
 * Checks for a primitive bigint; `BigInt` objects fail.
 *
 * @pure
 */
export function isBigInt(candidate: unknown): candidate is bigint {
  return typeof candidate === "bigint";
}

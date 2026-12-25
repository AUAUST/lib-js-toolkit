/**
 * Checks for a primitive symbol; `Symbol` objects fail.
 *
 * @pure
 */
export function isSymbol(candidate: unknown): candidate is symbol {
  return typeof candidate === "symbol";
}

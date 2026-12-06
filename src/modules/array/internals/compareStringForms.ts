import { isSymbol } from "#modules/guard/guards/isSymbol.ts";

/**
 * Orders two items by their string forms, as `Array.prototype.sort` does
 * without a comparator.
 *
 * @throws {TypeError} when an item is a symbol.
 * @pure
 */
export function compareStringForms(left: unknown, right: unknown): -1 | 0 | 1 {
  if (isSymbol(left) || isSymbol(right)) {
    throw new TypeError("Cannot convert a symbol to a string.");
  }

  const leftString = String(left);
  const rightString = String(right);

  if (leftString < rightString) {
    return -1;
  }

  return leftString > rightString ? 1 : 0;
}

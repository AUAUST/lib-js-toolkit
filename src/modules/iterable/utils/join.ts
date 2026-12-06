import { isSymbol } from "#modules/guard/guards/isSymbol.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import { isString } from "#modules/string/guards/isString.ts";
import type { Joined, Maybe } from "#types";

/**
 * Joins the values of an iterable into a string with a separator, `","` by
 * default, reading it to its end; `null` and `undefined` join as `""`, as with
 * `Array.prototype.join`. A tuple of literals joins into a literal type. A
 * nullish source returns `undefined`.
 *
 * @throws {TypeError} when the source is not iterable, the separator is not a
 * string or a value is a symbol.
 * @pure
 */
export function join<
  const Items extends readonly unknown[],
  Separator extends string = ",",
>(iterable: Items, separator?: Separator): Joined<Items, Separator>;
export function join(iterable: Iterable<unknown>, separator?: string): string;
export function join(
  iterable: Maybe<Iterable<unknown>>,
  separator?: string,
): string | undefined;
export function join(
  iterable: Maybe<Iterable<unknown>>,
  separator = ",",
): string | undefined {
  if (iterable == null) {
    return;
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  if (!isString(separator)) {
    throw new TypeError("Expected a string separator.");
  }

  let result = "";
  let started = false;

  for (const value of iterable) {
    if (started) {
      result += separator;
    }

    started = true;

    if (isSymbol(value)) {
      throw new TypeError("Cannot convert a symbol to a string.");
    }

    if (value != null) {
      result += String(value);
    }
  }

  return result;
}

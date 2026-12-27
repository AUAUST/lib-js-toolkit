import { isFunction } from "#modules/function/guards/isFunction.ts";
import type { Maybe } from "#types";

/**
 * Calls the function with each item of an array and its index, skipping holes;
 * returns nothing. A nullish array calls nothing.
 *
 * @throws {TypeError} when the function is not callable.
 * @pure
 * @native nullsafe Array.prototype.forEach
 */
export function forEach<Items extends readonly unknown[]>(
  array: Maybe<Items>,
  fn: (value: Items[number], index: number) => unknown,
): void {
  if (array == null) {
    return;
  }

  if (!isFunction(fn)) {
    throw new TypeError("Expected a function.");
  }

  Reflect.apply(Array.prototype.forEach, array, [
    (item: Items[number], index: number) => {
      fn(item, index);
    },
  ]);
}

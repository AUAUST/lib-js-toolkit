import { from } from "#modules/array/utils/from.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import { isString } from "#modules/string/guards/isString.ts";

// @debt Callers passing a plain `object` get `unknown[]` and rely on their overloads to restore the item type; typing them all with `Iterable<Item>` would keep it.
/** @pure */
export function copyIterable<Item>(iterable: Iterable<Item> & object): Item[];
export function copyIterable(iterable: object): unknown[];
export function copyIterable(iterable: object): unknown[] {
  if (isString(iterable)) {
    throw new TypeError("Expected a non-string iterable.");
  }

  if (!isIterable(iterable)) {
    throw new TypeError("Expected an iterable.");
  }

  return from(iterable);
}

import { isFunction } from "#modules/function/guards/isFunction.ts";
import { get } from "#modules/object/utils/get.ts";

/**
 * Checks that the candidate has a callable `Symbol.iterator`; strings
 * are iterable.
 *
 * @pure
 */
export function isIterable(candidate: unknown): candidate is Iterable<unknown> {
  return isFunction(get(candidate, Symbol.iterator));
}

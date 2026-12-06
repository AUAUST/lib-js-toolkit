import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isSafeInteger } from "#modules/number/guards/isSafeInteger.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { get } from "#modules/object/utils/get.ts";
import { isString } from "#modules/string/guards/isString.ts";

/**
 * Checks for a string, or a non-function object whose own or inherited `length`
 * is a safe integer of at least `0`. Reads `length`, running any getter; never
 * reads indexed entries.
 *
 * @pure
 */
export function isArrayLike(
  candidate: unknown,
): candidate is ArrayLike<unknown> {
  if (isString(candidate)) {
    return true;
  }

  if (!isObject(candidate) || isFunction(candidate)) {
    return false;
  }

  const length = get(candidate, "length");

  return isSafeInteger(length) && length >= 0;
}

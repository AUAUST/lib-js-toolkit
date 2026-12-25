import { isFunction } from "#modules/function/guards/isFunction.ts";
import { hasTag } from "#modules/object/utils/hasTag.ts";
import type { Fn } from "#types";

/**
 * Reads the `Object.prototype.toString` tag, so functions from other realms match
 * and functions merely returning the same result do not.
 *
 * @pure
 */
export function isAsyncGeneratorFunction(
  candidate: unknown,
): candidate is Fn<AsyncGenerator> {
  return isFunction(candidate) && hasTag(candidate, "AsyncGeneratorFunction");
}

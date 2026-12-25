import { isFunction } from "#modules/function/guards/isFunction.ts";
import { hasTag } from "#modules/object/utils/hasTag.ts";
import type { Fn } from "#types";

/**
 * Reads the `Object.prototype.toString` tag, so functions from other realms match
 * and functions merely returning the same result do not.
 *
 * @pure
 */
export function isGeneratorFunction(
  candidate: unknown,
): candidate is Fn<Generator> {
  return isFunction(candidate) && hasTag(candidate, "GeneratorFunction");
}

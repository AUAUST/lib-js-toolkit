import { hasTag } from "#modules/object/utils/hasTag.ts";
import type { AsyncFn } from "#types";

/**
 * Reads the `Object.prototype.toString` tag, so functions from other realms match
 * and functions merely returning the same result do not.
 *
 * @pure
 */
export function isAsyncFunction(candidate: unknown): candidate is AsyncFn {
  return hasTag(candidate, "AsyncFunction");
}

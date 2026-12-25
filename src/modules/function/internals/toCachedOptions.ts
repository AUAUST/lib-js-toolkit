import { isCallable } from "#modules/function/guards/isCallable.ts";
import type { CachedOptions } from "#modules/function/utils/cache.ts";
import type { Callee } from "#types";

/**
 * Resolves caching options or a key resolver alone, which also caches primitive
 * keys, into the options.
 */
export function toCachedOptions(
  options: CachedOptions | Callee,
): CachedOptions {
  return isCallable(options)
    ? { cachePrimitives: true, resolveKey: options }
    : options;
}

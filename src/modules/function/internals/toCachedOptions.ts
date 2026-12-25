import { isCallable } from "#modules/function/guards/isCallable.ts";
import type { CachedOptions } from "#modules/function/utils/cache.ts";
import type { Callee } from "#types";

/**
 * Resolves caching options, or a key resolver alone, into the options.
 */
export function toCachedOptions(
  options: CachedOptions | Callee,
): CachedOptions {
  return isCallable(options) ? { resolveKey: options } : options;
}

import { isCallable } from "#modules/function/guards/isCallable.ts";
import { toFunction } from "#modules/function/utils/toFunction.ts";
import { identity } from "#modules/general/utils/identity.ts";
import type { Callee } from "#types";

interface Keying {
  keyFor(this: void, ...args: unknown[]): unknown;
  isBypassed(this: void, key: unknown): boolean;
}

/**
 * Resolves cache keys through `resolveKey`, or to the first argument without
 * one. Only a resolver's `undefined` key bypasses the cache.
 *
 * @confined
 */
export function toKeying(resolveKey: Callee | undefined): Keying {
  if (!isCallable(resolveKey)) {
    return {
      keyFor: identity.bind(undefined),
      isBypassed: () => false,
    };
  }

  return {
    keyFor: toFunction(resolveKey, resolveKey),
    isBypassed: (key) => key === undefined,
  };
}

import { compose } from "#modules/composer/utils/compose.ts";
import { methods } from "#modules/composer/utils/methods.ts";
import { isCallable } from "#modules/function/guards/isCallable.ts";
import { toFunction } from "#modules/function/utils/toFunction.ts";
import { identity } from "#modules/general/utils/identity.ts";
import { defineProperty } from "#modules/object/utils/defineProperty.ts";
import type { Cached } from "#modules/function/utils/cache.ts";
import type { Callee } from "#types";

interface CacheStore {
  get(key: unknown): unknown;
  has(key: unknown): boolean;
  set(key: unknown, value: unknown): unknown;
  delete(key: unknown): boolean;
  clear(): void;
}

/**
 * Wraps `closure` in a function named `name` that caches its results in `store`,
 * keyed by the first argument or by `resolveKey`. A key resolver returning
 * undefined bypasses the store. Both resolvers are resolved once; caller receivers
 * are ignored. The store decides which keys it keeps.
 *
 * @confined
 */
export function cacheIn(
  store: CacheStore,
  closure: Callee,
  resolveKey: Callee | undefined,
  name: string,
): Cached<Callee> {
  const hasKeyResolver = isCallable(resolveKey);

  const keyFor = hasKeyResolver
    ? toFunction(resolveKey, resolveKey)
    : identity.bind(undefined);

  const resolveValue = toFunction(closure, closure);

  /** @confined */
  function cached(this: void, ...args: unknown[]): unknown {
    const key = keyFor(...args);

    if (hasKeyResolver && key === undefined) {
      return resolveValue(...args);
    }

    if (store.has(key)) {
      return store.get(key);
    }

    const result = resolveValue(...args);

    store.set(key, result);

    return result;
  }

  function clear(): void {
    store.clear();
  }

  function value(key: unknown): unknown {
    return store.get(key);
  }

  function has(key: unknown): boolean {
    return store.has(key);
  }

  function deleteEntry(key: unknown): boolean {
    return store.delete(key);
  }

  defineProperty(cached, "name", {
    value: name,
  });

  return compose(
    cached,
    methods({
      keyFor,
      clear,
      value,
      has,
      delete: deleteEntry,
    }),
  );
}

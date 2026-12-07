import { isCallable } from "#modules/function/guards/isCallable.ts";
import { cacheIn } from "#modules/function/internals/cacheIn.ts";
import { isContainer } from "#modules/guard/guards/isContainer.ts";
import type { Callable } from "#modules/protocol/types";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallSignature,
  Fn,
} from "#types";

export type CacheResolver<
  Return = any,
  Arguments extends readonly any[] = any[],
> =
  | Callable<Return, Arguments>
  | Fn<Return, Arguments, void>;

export type KeyResolver<Closure extends Callee, Key> = Callee<
  Key,
  CallParameters<Closure>,
  Closure
>;

export type Cached<
  Closure extends CacheResolver,
  Key = CallParameters<Closure>[0],
> = CallSignature<Closure> & {
  /**
   * Calls the cached function without overriding its resolver's receiver.
   */
  call(
    thisArg: undefined,
    ...args: CallParameters<Closure>
  ): CallReturnType<Closure>;

  /**
   * Resolves a key without computing or caching a value. Callable resolvers use
   * their holders as receivers; caller receivers are ignored.
   */
  keyFor(this: void, ...args: CallParameters<Closure>): Key;

  /**
   * Clears the cached values.
   */
  clear(): void;

  /**
   * Returns the cached entry for the resolved key only if it already exists.
   * Does not compute the value if it doesn't exist.
   */
  value(key: Key): CallReturnType<Closure> | undefined;

  /**
   * Returns true if the cache contains an entry for the resolved key.
   */
  has(key: Key): boolean;

  /**
   * Deletes the cached entry for the resolved key.
   */
  delete(key: Key): boolean;
};

export interface CachedOptions<Closure extends Callee = Callee, Key = unknown> {
  /**
   * Resolves the cache key from all closure arguments. Callable objects use their
   * holders as receivers. Resolved once at setup. Returning undefined bypasses
   * cache reads and writes.
   */
  resolveKey?: KeyResolver<Closure, Key> | undefined;

  /**
   * Caches primitive keys in a strong Map when true. These entries remain until
   * explicitly deleted or cleared.
   *
   * @default false
   */
  cachePrimitives?: boolean | undefined;
}

/**
 * Caches results by the first argument, weakly for object and function keys. A
 * key resolver can override the first argument; undefined bypasses the cache.
 * Passing a key resolver directly enables primitive caching. In options,
 * `resolveKey` leaves `cachePrimitives` false by default.
 *
 * @pure
 */
export function cache<Closure extends CacheResolver, Key>(
  closure: Closure,
  resolveKey: KeyResolver<Closure, Key>,
): Cached<Closure, Key>;
export function cache<
  Closure extends CacheResolver,
  Key = CallParameters<Closure>[0],
>(
  closure: Closure,
  options?: CachedOptions<Closure, Key>,
): Cached<Closure, Key>;
export function cache(
  closure: Callee,
  options: CachedOptions | Callee = {},
): Cached<Callee> {
  const { cachePrimitives = false, resolveKey } = isCallable(options)
    ? {
        cachePrimitives: true,
        resolveKey: options,
      }
    : options;

  const primitives = cachePrimitives ? new Map<unknown, unknown>() : undefined;

  // @debt A const holder in place of `let` only because engrenage charges reading an enclosing `let` as `observing`; the state is the same.
  const objects = { cache: new WeakMap<object, unknown>() };

  function get(key: unknown): unknown {
    return isContainer(key) ? objects.cache.get(key) : primitives?.get(key);
  }

  function has(key: unknown): boolean {
    return isContainer(key)
      ? objects.cache.has(key)
      : (primitives?.has(key) ?? false);
  }

  function set(key: unknown, value: unknown): void {
    if (isContainer(key)) {
      objects.cache.set(key, value);
    } else {
      primitives?.set(key, value);
    }
  }

  function deleteEntry(key: unknown): boolean {
    return isContainer(key)
      ? objects.cache.delete(key)
      : (primitives?.delete(key) ?? false);
  }

  function clear(): void {
    objects.cache = new WeakMap();
    primitives?.clear();
  }

  return cacheIn(
    {
      get,
      has,
      set,
      delete: deleteEntry,
      clear,
    },
    closure,
    resolveKey,
    "cached",
  );
}

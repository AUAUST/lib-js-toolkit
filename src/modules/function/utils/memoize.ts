import { compose } from "#modules/composer/utils/compose.ts";
import { getter } from "#modules/composer/utils/getter.ts";
import { isCallable } from "#modules/function/guards/isCallable.ts";
import { cacheIn } from "#modules/function/internals/cacheIn.ts";
import type {
  Cached,
  CachedOptions,
  CacheResolver,
  KeyResolver,
} from "#modules/function/utils/cache.ts";
import type { Callee, CallParameters } from "#types";

/**
 * The function `memoize` returns, with access to its entries.
 */
export type Memoized<
  Closure extends CacheResolver = CacheResolver,
  Key = CallParameters<Closure>[0],
> = Cached<Closure, Key> & {
  /**
   * The number of cached entries.
   */
  get size(): number;
};

/**
 * The options of `memoize`.
 */
export type MemoizedOptions<
  Closure extends Callee = Callee,
  Key = unknown,
> = Pick<CachedOptions<Closure, Key>, "resolveKey">;

/**
 * Caches results by the first argument or a custom resolved key. Returning
 * undefined from a key resolver bypasses cache reads and writes. Caller receivers
 * are ignored; callable resolvers retain their holders. Both resolvers are
 * resolved once at setup.
 *
 * @pure
 */
export function memoize<Closure extends CacheResolver, Key>(
  closure: Closure,
  resolveKey: KeyResolver<Closure, Key>,
): Memoized<Closure, Key>;
export function memoize<
  Closure extends CacheResolver,
  Key = CallParameters<Closure>[0],
>(
  closure: Closure,
  options?: MemoizedOptions<Closure, Key>,
): Memoized<Closure, Key>;
export function memoize(
  closure: CacheResolver,
  options: MemoizedOptions | Callee = {},
): Memoized {
  const resolveKey = isCallable(options) ? options : options.resolveKey;

  const cache = new Map<unknown, unknown>();

  return compose(
    cacheIn(cache, closure, resolveKey, "memoized"),
    getter("size", () => cache.size),
  );
}

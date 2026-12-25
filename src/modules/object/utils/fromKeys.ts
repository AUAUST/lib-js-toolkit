import { assertNonStringIterable } from "#modules/internal/utils/assertNonStringIterable.ts";
import { setOwn } from "#modules/object/internals/setOwn.ts";

/**
 * Builds a new plain object from any iterable of keys but a string, storing
 * under each key the resolver's result for it. A repeated key calls the resolver
 * again and the last result wins.
 *
 * @throws {TypeError} When `keys` is a string or is not iterable.
 * @pure
 */
export function fromKeys<const Key extends PropertyKey, Value>(
  keys: Iterable<Key> & object,
  resolver: (key: Key) => Value,
): { -readonly [K in Key]: Value };
export function fromKeys(
  keys: Iterable<PropertyKey> & object,
  resolver: (key: PropertyKey) => unknown,
): Record<PropertyKey, unknown> {
  assertNonStringIterable(keys);

  const result: Record<PropertyKey, unknown> = {};

  for (const key of keys) {
    setOwn(result, key, resolver(key));
  }

  return result;
}

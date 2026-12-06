import { property } from "#modules/composer/utils/property.ts";

/**
 * Creates an entry defining `key` as a non-enumerable, configurable and read-only
 * accessor calling `get`, as a class getter.
 *
 * @pure
 */
export function getter<
  Key extends PropertyKey,
  Getter extends (this: never) => unknown,
>(key: Key, get: Getter) {
  return property(key, {
    get,
    enumerable: false,
  });
}

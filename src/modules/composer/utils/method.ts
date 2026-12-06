import { property } from "#modules/composer/utils/property.ts";

/**
 * Creates an entry defining `key` as a non-enumerable, writable and configurable
 * `method`, as a class method.
 *
 * @pure
 */
export function method<
  Key extends PropertyKey,
  const Method extends (...args: never) => unknown,
>(key: Key, method: Method) {
  return property(key, {
    value: method,
    writable: true,
    enumerable: false,
  });
}

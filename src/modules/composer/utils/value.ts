import { property } from "#modules/composer/utils/property.ts";

/**
 * Creates an entry defining `key` as an enumerable, writable and configurable
 * `value`, as an instance field.
 *
 * @pure
 */
export function value<Key extends PropertyKey, const Value>(
  key: Key,
  value: Value,
) {
  return property(key, {
    value,
    writable: true,
  });
}

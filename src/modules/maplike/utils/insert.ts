import { StateError } from "#errors";
import { toStringOrTag } from "#modules/string/utils/toStringOrTag.ts";
import type { MapLike } from "#modules/maplike/types";

/**
 * Stores `value` under `key` and returns `map`.
 *
 * @throws {StateError} When `map.has(key)`, leaving the stored value unchanged.
 * @confined
 */
export function insert<Target extends MapLike<Key, Value>, Key, Value>(
  map: Target,
  key: Key,
  value: Value,
): Target {
  if (map.has(key)) {
    throw new StateError(`Key "${toStringOrTag(key)}" is already set.`);
  }

  map.set(key, value);

  return map;
}

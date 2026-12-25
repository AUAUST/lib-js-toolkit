import { sameValueZero } from "#modules/general/utils/sameValueZero.ts";
import { has } from "#modules/object/utils/has.ts";

/**
 * Returns `function equaled`, telling whether its candidate has `key` holding
 * `value`, compared by SameValueZero so `NaN` matches `NaN`.
 *
 * @pure
 */
export function propertyEquals<Key extends PropertyKey, const Value>(
  key: Key,
  value: Value,
): <Target>(candidate: Target) => candidate is Target & Record<Key, Value> {
  return function equaled<Target>(
    candidate: Target,
  ): candidate is Target & Record<Key, Value> {
    return has(candidate, key) && sameValueZero(candidate[key], value);
  };
}

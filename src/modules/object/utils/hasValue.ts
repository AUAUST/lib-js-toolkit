import { sameValueZero } from "#modules/general/utils/sameValueZero.ts";
import { has } from "#modules/object/utils/has.ts";

/**
 * Whether `has(target, key)` and the value read at `key` equals `value` by
 * SameValueZero, so `NaN` matches `NaN`. The key may be inherited.
 *
 * @pure
 */
export function hasValue(
  target: unknown,
  key: PropertyKey,
  value: unknown,
): boolean {
  return has(target, key) && sameValueZero(target[key], value);
}

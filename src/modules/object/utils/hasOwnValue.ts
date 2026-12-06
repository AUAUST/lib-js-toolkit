import { sameValueZero } from "#modules/general/utils/sameValueZero.ts";
import { get } from "#modules/object/utils/get.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";

/**
 * Whether `hasOwn(target, key)` and the value read at `key` equals `value` by
 * SameValueZero, so `NaN` matches `NaN`. An inherited key returns `false`.
 *
 * @throws {TypeError} when the target is null or undefined, as `hasOwn`.
 * @pure
 */
export function hasOwnValue(
  target: unknown,
  key: PropertyKey,
  value: unknown,
): boolean {
  return hasOwn(target, key) && sameValueZero(get(target, key), value);
}

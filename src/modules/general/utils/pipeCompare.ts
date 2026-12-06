import { every } from "#modules/array/utils/every.ts";
import { map } from "#modules/array/utils/map.ts";
import { call } from "#modules/function/utils/call.ts";
import { sameValueZero } from "#modules/general/utils/sameValueZero.ts";
import type { Callee } from "#types";

/**
 * Returns whether every value equals the others by SameValueZero once passed
 * through `transform`, each value transformed once, so `NaN` results match. Fewer
 * than two values compare as equal. A failure of `transform` propagates.
 *
 * @pure
 */
export function pipeCompare<T>(
  transform: Callee<unknown, [value: T]>,
  ...values: T[]
): boolean {
  const transformed = map(values, (value) => {
    return call(transform, value);
  });

  return every(transformed, (value) => {
    return sameValueZero(value, transformed[0]);
  });
}

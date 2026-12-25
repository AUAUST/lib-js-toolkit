import { max as maxOf } from "#modules/math/utils/max.ts";
import { min as minOf } from "#modules/math/utils/min.ts";

/**
 * Restricts a value to the inclusive range from `min` to `max`; `max` wins when
 * `min` exceeds it, and any `NaN` gives `NaN`.
 *
 * @pure
 */
export function clamp(value: number, min: number, max: number): number {
  return minOf(maxOf(value, min), max);
}

/**
 * Returns whether the value lies within `min` and `max`, both inclusive;
 * infinities compare as ordinary bounds, any `NaN` gives `false`, and numbers
 * compare with bigints by their mathematical values.
 *
 * @pure
 */
export function isBetween(
  value: number | bigint,
  min: number | bigint,
  max: number | bigint,
): boolean {
  return min <= value && value <= max;
}

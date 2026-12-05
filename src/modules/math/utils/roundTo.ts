import { round } from "#modules/math/utils/round.ts";
import { isFinite } from "#modules/number/guards/isFinite.ts";

/**
 * Rounds a value to the nearest multiple of `step`.
 *
 * @throws {RangeError} unless `step` is positive and finite.
 */
export function roundTo(value: number, step: number): number {
  if (!isFinite(step) || step <= 0) {
    throw new RangeError("Step must be positive and finite.");
  }

  // @debt Floating-point artifacts leak into the result: roundTo(0.3, 0.1) is 0.30000000000000004.
  return round(value / step) * step;
}

import { max } from "#modules/math/utils/max.ts";
import { round } from "#modules/math/utils/round.ts";
import { isFinite } from "#modules/number/guards/isFinite.ts";
import { isSafeInteger } from "#modules/number/guards/isSafeInteger.ts";
import { splitFirst } from "#modules/string/utils/splitFirst.ts";

const maxDecimalStepDigits = 999_999_999_999_999;

const maxExactPowerOfTen = 22;

function decimalPlacesOf(step: number): number {
  const [mantissa, exponent = "0"] = splitFirst(String(step), "e");
  const [, fraction = ""] = splitFirst(mantissa, ".");

  return max(0, fraction.length - Number(exponent));
}

/**
 * Rounds a value to the nearest multiple of `step`. A step of at most 15
 * significant decimal digits gives the multiple nearest its decimal value:
 * `roundTo(0.3, 0.1)` is `0.3`.
 *
 * @throws {RangeError} unless `step` is positive and finite.
 * @pure
 */
export function roundTo(value: number, step: number): number {
  if (!isFinite(step) || step <= 0) {
    throw new RangeError("Step must be positive and finite.");
  }

  const multiple = round(value / step);
  const places = decimalPlacesOf(step);

  if (places <= maxExactPowerOfTen) {
    const factor = 10 ** places;
    const scaledStep = round(step * factor);
    const scaled = multiple * scaledStep;

    if (scaledStep <= maxDecimalStepDigits && isSafeInteger(scaled)) {
      return scaled / factor;
    }
  }

  return multiple * step;
}

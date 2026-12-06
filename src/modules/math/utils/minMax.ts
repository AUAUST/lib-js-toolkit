import { max } from "#modules/math/utils/max.ts";
import { min } from "#modules/math/utils/min.ts";

/**
 * Returns the smallest and largest of `values`.
 *
 * @throws {RangeError} without values.
 * @pure
 */
export function minMax(...values: number[]): [min: number, max: number] {
  if (values.length === 0) {
    throw new RangeError("Expected at least one value.");
  }

  return [min(...values), max(...values)];
}

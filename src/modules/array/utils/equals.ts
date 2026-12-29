import { sameValueZero } from "#modules/general/utils/sameValueZero.ts";

/**
 * Tells whether two arrays have the same length and equal items at each index,
 * compared shallowly by SameValueZero so `NaN` matches `NaN` and distinct objects
 * differ; holes read as `undefined`.
 *
 * @pure
 */
export function equals(
  array: readonly unknown[],
  other: readonly unknown[],
): boolean {
  if (array.length !== other.length) {
    return false;
  }

  let index = 0;

  for (const element of array) {
    if (!sameValueZero(element, other[index++])) {
      return false;
    }
  }

  return true;
}

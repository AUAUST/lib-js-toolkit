import { sameValueZero } from "#modules/general/utils/sameValueZero.ts";
import { min } from "#modules/math/utils/min.ts";
import { trunc } from "#modules/math/utils/trunc.ts";
import { isNaN } from "#modules/number/guards/isNaN.ts";
import type { Maybe } from "#types";

/**
 * Returns the last index of the value in an array, or `-1` when absent, compared
 * by SameValueZero so `NaN` matches `NaN`, unlike `Array.prototype.lastIndexOf`.
 * The search runs backwards from `fromIndex`: the last index when omitted, `0`
 * when `undefined` or `NaN`, a negative one counted from the end; holes are
 * skipped. A nullish array returns `undefined`.
 *
 * @pure
 * @native variant Array.prototype.lastIndexOf
 */
export function lastIndexOf<Items extends readonly unknown[]>(
  array: Items,
  value: NoInfer<Items[number]>,
  fromIndex?: number,
): number;
export function lastIndexOf<Items extends readonly unknown[]>(
  array: Maybe<Items>,
  value: NoInfer<Items[number]>,
  fromIndex?: number,
): number | undefined;
export function lastIndexOf(
  array: Maybe<readonly unknown[]>,
  value: unknown,
  ...position: [fromIndex?: number]
): number | undefined {
  if (array == null) {
    return;
  }

  const [fromIndex] = position;

  const from = position.length === 0
    ? array.length - 1
    : fromIndex === undefined || isNaN(fromIndex)
      ? 0
      : trunc(fromIndex);

  const start = from < 0 ? array.length + from : min(from, array.length - 1);

  for (let index = start; index >= 0; index--) {
    if (index in array && sameValueZero(array[index], value)) {
      return index;
    }
  }

  return -1;
}

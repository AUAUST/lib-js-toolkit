import { createFirstSeen } from "#modules/array/internals/createFirstSeen.ts";
import type { Maybe } from "#types";

/**
 * Tells whether an array holds an item twice, compared by SameValueZero so `NaN`
 * matches `NaN`, stopping at the first repeat; holes are skipped. A nullish
 * array returns `undefined`.
 *
 * @pure
 */
export function hasDuplicates(array: readonly unknown[]): boolean;
export function hasDuplicates(
  array: Maybe<readonly unknown[]>,
): boolean | undefined;
export function hasDuplicates(
  array: Maybe<readonly unknown[]>,
): boolean | undefined {
  if (array == null) {
    return;
  }

  const isFirst = createFirstSeen();

  return array.some((item) => !isFirst(item));
}

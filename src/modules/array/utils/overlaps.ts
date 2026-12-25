import { toMembership } from "#modules/internal/utils/toMembership.ts";
import type { Maybe } from "#types";

/**
 * Tells whether any item of an array is among `candidates`, stopping at the
 * first match. `candidates` is a set-like read through its `has`, or an iterable
 * compared by SameValueZero so `NaN` matches `NaN`. Holes are skipped. A nullish
 * array returns `undefined`.
 *
 * @throws {TypeError} when `candidates` is neither iterable nor set-like.
 * @pure
 */
export function overlaps<Items extends readonly unknown[]>(
  array: Items,
  candidates:
    | Iterable<NoInfer<Items[number]>>
    | {
        /**
         * Whether it holds `value`, by any truthy result.
         */
        has(value: NoInfer<Items[number]>): unknown;
      },
): boolean;
export function overlaps<Items extends readonly unknown[]>(
  array: Maybe<Items>,
  candidates:
    | Iterable<NoInfer<Items[number]>>
    | {
        /**
         * Whether it holds `value`, by any truthy result.
         */
        has(value: NoInfer<Items[number]>): unknown;
      },
): boolean | undefined;
export function overlaps(
  array: Maybe<readonly unknown[]>,
  candidates: Iterable<unknown> | { has(value: unknown): unknown },
): boolean | undefined {
  if (array == null) {
    return;
  }

  const isMember = toMembership(candidates);

  return array.some((item) => isMember(item));
}

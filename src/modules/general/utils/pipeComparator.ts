import { pipeCompare } from "#modules/general/utils/pipeCompare.ts";
import type { Callee } from "#types";

/**
 * Returns `pipeCompare` bound to `transform`, so one pre-processing serves
 * every comparison.
 *
 * @pure
 */
export function pipeComparator<T>(
  transform: Callee<unknown, [value: T]>,
): (...values: T[]) => boolean {
  return (...values: T[]): boolean => {
    return pipeCompare(transform, ...values);
  };
}

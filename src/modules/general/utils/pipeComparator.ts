import { toFunction } from "#modules/function/utils/toFunction.ts";
import { pipeCompare } from "#modules/general/utils/pipeCompare.ts";
import type { Callee } from "#types";

/**
 * Returns `pipeCompare` bound to `transform`, so one pre-processing serves every
 * comparison. A callable `transform` is resolved once, here.
 *
 * @pure
 */
export function pipeComparator<T>(
  transform: Callee<unknown, [value: T]>,
): (...values: T[]) => boolean {
  const resolved = toFunction(transform);

  return (...values: T[]): boolean => {
    return pipeCompare(resolved, ...values);
  };
}

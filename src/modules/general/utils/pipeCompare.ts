import { call } from "#modules/function/utils/call.ts";
import type { Callee } from "#types";

// @debt Compares with `===` while `deepEquals` uses `sameValueZero`, so transforms yielding `NaN` never match.
/**
 * Returns whether every value is `===` to the others once passed through
 * `transform`, each value transformed once. Fewer than two values compare as
 * equal. A failure of `transform` propagates.
 *
 * @pure
 */
export function pipeCompare<T>(
  transform: Callee<unknown, [value: T]>,
  ...values: T[]
): boolean {
  const transformed = values.map((value) => {
    return call(transform, value);
  });

  return transformed.every((value) => {
    return value === transformed[0];
  });
}

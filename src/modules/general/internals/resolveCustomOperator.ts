import { StateError } from "#errors/StateError.ts";
import { isBoolean } from "#modules/boolean/guards/isBoolean.ts";
import { call } from "#modules/function/utils/call.ts";
import type { CustomOperators } from "#modules/general/utils/compare.ts";

/**
 * Resolves `compare`'s custom operator to a comparison, or `undefined` when
 * `customOperators` does not define it.
 *
 * @throws {StateError} when the operator is disabled
 * @pure
 */
export function resolveCustomOperator(
  operator: string,
  customOperators: CustomOperators | undefined,
): ((a: unknown, b: unknown) => boolean) | undefined {
  if (!customOperators || !(operator in customOperators)) {
    return;
  }

  const customOperator = customOperators[operator];

  if (isBoolean(customOperator)) {
    return () => customOperator;
  }

  if (customOperator == null) {
    throw new StateError(`Attempted to use a disabled operator '${operator}'`);
  }

  return (a, b) => !!call(customOperator, a, b);
}

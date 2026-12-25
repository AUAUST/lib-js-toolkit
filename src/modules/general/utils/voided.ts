import { toFunction } from "#modules/function/utils/toFunction.ts";
import type { Callee, CallParameters, CallThisParameterType } from "#types";

/**
 * `Closure` with its receiver and parameters, returning nothing.
 */
export type Voided<Closure extends Callee> = (
  this: CallThisParameterType<Closure>,
  ...args: CallParameters<Closure>
) => void;

/**
 * Returns the resolved `closure` as a function that ignores its return value.
 *
 * @pure
 */
export function voided<Closure extends Callee>(
  closure: Closure,
): Voided<Closure> {
  const resolved = toFunction(closure);

  return function voided(this, ...args) {
    Reflect.apply(resolved, this, args);
  };
}

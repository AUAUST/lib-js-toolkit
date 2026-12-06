import { toFunction } from "#modules/function/utils/toFunction.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

/**
 * Returns a function calling `closure`, resolved once, with its receiver
 * and arguments, and returning `mapper` applied to the result as returned,
 * a promise included.
 *
 * @pure
 */
export function mapReturn<Closure extends Callee, Result>(
  closure: Closure,
  mapper: (result: CallReturnType<Closure>) => Result,
): (
  this: CallThisParameterType<Closure>,
  ...args: CallParameters<Closure>
) => Result {
  const resolved = toFunction(closure);

  return function mapped(this: CallThisParameterType<Closure>, ...args) {
    return mapper(Reflect.apply(resolved, this, args));
  };
}

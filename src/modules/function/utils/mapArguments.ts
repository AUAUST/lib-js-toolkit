import { toFunction } from "#modules/function/utils/toFunction.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

/**
 * Returns a function passing its arguments through `mapper` before calling
 * `closure`, resolved once, with the returned function's receiver.
 *
 * @pure
 */
export function mapArguments<
  Closure extends Callee,
  Arguments extends readonly any[],
>(
  closure: Closure,
  mapper: (...args: Arguments) => CallParameters<Closure>,
): (
  this: CallThisParameterType<Closure>,
  ...args: Arguments
) => CallReturnType<Closure> {
  const resolved = toFunction(closure);

  return function mapped(this: CallThisParameterType<Closure>, ...args) {
    return Reflect.apply(resolved, this, mapper(...args));
  };
}

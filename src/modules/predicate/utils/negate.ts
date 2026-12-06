import { toFunction } from "#modules/function/utils/toFunction.ts";
import type { Callee, CallParameters, CallThisParameterType } from "#types";

/**
 * Wraps `closure` as `function negated`, forwarding `this` and arguments
 * and returning the opposite boolean of its result. A callable `closure` is
 * resolved once, here.
 *
 * @pure
 * @shorthand not
 */
export function negate<Callback extends Callee>(
  closure: Callback,
): (
  this: CallThisParameterType<Callback>,
  ...args: CallParameters<Callback>
) => boolean;
export function negate(closure: Callee): (...args: unknown[]) => boolean {
  const predicate = toFunction(closure);

  return function negated(this: unknown, ...args: unknown[]): boolean {
    return !Reflect.apply(predicate, this, args);
  };
}

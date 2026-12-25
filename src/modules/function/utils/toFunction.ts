import { isFunction } from "#modules/function/guards/isFunction.ts";
import { callableMethod } from "#modules/function/internals/callableMethod.ts";
import { toStringOrTag } from "#modules/string/utils/toStringOrTag.ts";
import type { Callable } from "#modules/protocol/types";
import type { Callee, CallSignature, CallThisParameterType } from "#types";

/**
 * Resolves a callable to a function, bound to `thisArg` when given. A function
 * comes back as is without one; a `Callable` then receives itself when called
 * without a receiver.
 *
 * @throws {TypeError} when `value` is not callable.
 * @pure
 */
export function toFunction<Target extends Callable>(
  value: Target,
  thisArg?: CallThisParameterType<Target>,
): OmitThisParameter<CallSignature<Target>>;
export function toFunction<Target extends Callee>(
  value: Target,
  thisArg: CallThisParameterType<Target>,
): OmitThisParameter<CallSignature<Target>>;
export function toFunction<Target extends Callee>(
  value: Target,
): CallSignature<Target>;
export function toFunction(
  value: Callee,
  thisArg?: any,
): (...args: any[]) => any {
  const method = callableMethod(value);

  if (method) {
    if (thisArg !== undefined) {
      return method.bind(thisArg);
    }

    return function callable(this: any, ...args: any[]) {
      return Reflect.apply(method, this === undefined ? value : this, args);
    };
  }

  if (isFunction(value)) {
    return thisArg === undefined ? value : value.bind(thisArg);
  }

  throw new TypeError(`${toStringOrTag(value)} is not callable`);
}

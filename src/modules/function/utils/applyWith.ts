import { isFunction } from "#modules/function/guards/isFunction.ts";
import { callableMethod } from "#modules/function/internals/callableMethod.ts";
import { toStringOrTag } from "#modules/string/utils/toStringOrTag.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

/**
 * Calls `callback` with `thisArg` and the `args` list, like `Reflect.apply`, also
 * accepting a `Callable`, which receives itself when `thisArg` is `undefined`.
 *
 * @throws {TypeError} when `callback` is not callable.
 * @pure
 * @native equal Reflect.apply
 */
export function applyWith<Target extends Callee<any, readonly []>>(
  callback: Target,
  thisArg: CallThisParameterType<Target>,
  args?: CallParameters<Target>,
): CallReturnType<Target>;
export function applyWith<Target extends Callee>(
  callback: Target,
  thisArg: CallThisParameterType<Target>,
  args: CallParameters<Target>,
): CallReturnType<Target>;
export function applyWith(
  callback: unknown,
  thisArg: unknown,
  args: readonly unknown[] = [],
): unknown {
  const method = callableMethod(callback);

  if (method) {
    return Reflect.apply(
      method,
      thisArg === undefined ? callback : thisArg,
      args,
    );
  }

  if (isFunction(callback)) {
    return Reflect.apply(callback, thisArg, args);
  }

  throw new TypeError(`${toStringOrTag(callback)} is not callable`);
}

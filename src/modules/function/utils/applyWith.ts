import { toFunction } from "#modules/function/utils/toFunction.ts";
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
  callback: Callee,
  thisArg: unknown,
  args: readonly unknown[] = [],
): unknown {
  return Reflect.apply(toFunction(callback), thisArg, args);
}

import { isCallable } from "#modules/function/guards/isCallable.ts";
import { applyWith } from "#modules/function/utils/applyWith.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  MethodName,
  MethodParameters,
  MethodReturnType,
  NullaryMethodName,
} from "#types";

/**
 * Calls a method, given by name or as a callable, with `target` as receiver
 * and the `args` list.
 *
 * @throws {TypeError} when the method is not callable.
 * @pure
 */
export function applyMethod<
  Target extends object,
  const Key extends NullaryMethodName<Target>,
>(
  target: Target,
  method: Key,
  args?: MethodParameters<Target, Key>,
): MethodReturnType<Target, Key>;
export function applyMethod<
  Target extends object,
  const Key extends MethodName<Target>,
>(
  target: Target,
  method: Key,
  args: MethodParameters<Target, Key>,
): MethodReturnType<Target, Key>;
export function applyMethod<
  Target extends object,
  Method extends Callee<any, any, Target>,
>(
  target: Target,
  method: Method,
  args: CallParameters<Method>,
): CallReturnType<Method>;
export function applyMethod(
  target: Record<PropertyKey, any>,
  method: PropertyKey | Callee,
  args: any,
): unknown {
  return applyWith(isCallable(method) ? method : target[method], target, args);
}

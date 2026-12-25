import { applyWith } from "#modules/function/utils/applyWith.ts";
import type { Callee, CallParameters, CallReturnType } from "#types";

/**
 * The type of `apply`; its own `call` and `apply` ignore the receiver
 * they are given.
 */
export interface Apply {
  <Target extends Callee<any, readonly []>>(
    callback: Target,
    args?: CallParameters<Target>,
  ): CallReturnType<Target>;
  <Target extends Callee>(
    callback: Target,
    args: CallParameters<Target>,
  ): CallReturnType<Target>;
  call<Target extends Callee<any, readonly []>>(
    thisArg: unknown,
    callback: Target,
    args?: CallParameters<Target>,
  ): CallReturnType<Target>;
  call<Target extends Callee>(
    thisArg: unknown,
    callback: Target,
    args: CallParameters<Target>,
  ): CallReturnType<Target>;
  apply<Target extends Callee<any, readonly []>>(
    thisArg: unknown,
    args: readonly [callback: Target, args?: CallParameters<Target>],
  ): CallReturnType<Target>;
  apply<Target extends Callee>(
    thisArg: unknown,
    args: readonly [callback: Target, args: CallParameters<Target>],
  ): CallReturnType<Target>;
}

/**
 * Calls `callback` with the `args` list and an `undefined` receiver, whatever
 * receiver `apply` itself gets; a `Callable` receives itself. Use `applyWith`
 * for an explicit receiver.
 *
 * @pure
 */
export const apply: Apply = function apply(
  callback: Callee,
  args: readonly unknown[] = [],
): unknown {
  return applyWith(callback, undefined, args);
};

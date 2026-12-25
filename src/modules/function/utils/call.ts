import { applyWith } from "#modules/function/utils/applyWith.ts";
import type { Callee, CallParameters, CallReturnType } from "#types";

/**
 * The type of `call`; its own `call` and `apply` ignore the receiver
 * they are given.
 */
export interface Call {
  <Target extends Callee>(
    callback: Target,
    ...args: CallParameters<Target>
  ): CallReturnType<Target>;
  call<Target extends Callee>(
    thisArg: unknown,
    callback: Target,
    ...args: CallParameters<Target>
  ): CallReturnType<Target>;
  apply<Target extends Callee>(
    thisArg: unknown,
    args: readonly [callback: Target, ...args: CallParameters<Target>],
  ): CallReturnType<Target>;
}

/**
 * Calls `callback` with `args` and an `undefined` receiver, whatever receiver
 * `call` itself gets; a `Callable` receives itself. Use `callWith` for an
 * explicit receiver.
 *
 * @pure
 */
export const call: Call = function call(
  callback: Callee,
  ...args: unknown[]
): unknown {
  return applyWith(callback, undefined, args);
} as Call;

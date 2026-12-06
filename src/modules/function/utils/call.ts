import { applyWith } from "#modules/function/utils/applyWith.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

export interface Call {
  <Target extends Callee>(
    this: CallThisParameterType<Target>,
    callback: Target,
    ...args: CallParameters<Target>
  ): CallReturnType<Target>;
  call<Target extends Callee>(
    thisArg: CallThisParameterType<Target>,
    callback: Target,
    ...args: CallParameters<Target>
  ): CallReturnType<Target>;
  apply<Target extends Callee>(
    thisArg: CallThisParameterType<Target>,
    args: readonly [callback: Target, ...args: CallParameters<Target>],
  ): CallReturnType<Target>;
}

/** @pure */
export const call: Call = function call(
  this: unknown,
  callback: Callee,
  ...args: unknown[]
): unknown {
  return applyWith(callback, this, args);
} as Call;

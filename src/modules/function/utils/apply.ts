import { applyWith } from "#modules/function/utils/applyWith.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

export interface Apply {
  <Target extends Callee<any, readonly []>>(
    this: CallThisParameterType<Target>,
    callback: Target,
    args?: CallParameters<Target>,
  ): CallReturnType<Target>;
  <Target extends Callee>(
    this: CallThisParameterType<Target>,
    callback: Target,
    args: CallParameters<Target>,
  ): CallReturnType<Target>;
  call<Target extends Callee<any, readonly []>>(
    thisArg: CallThisParameterType<Target>,
    callback: Target,
    args?: CallParameters<Target>,
  ): CallReturnType<Target>;
  call<Target extends Callee>(
    thisArg: CallThisParameterType<Target>,
    callback: Target,
    args: CallParameters<Target>,
  ): CallReturnType<Target>;
  apply<Target extends Callee<any, readonly []>>(
    thisArg: CallThisParameterType<Target>,
    args: readonly [callback: Target, args?: CallParameters<Target>],
  ): CallReturnType<Target>;
  apply<Target extends Callee>(
    thisArg: CallThisParameterType<Target>,
    args: readonly [callback: Target, args: CallParameters<Target>],
  ): CallReturnType<Target>;
}

/** @pure */
export const apply: Apply = function apply(
  this: unknown,
  callback: Callee,
  args: readonly unknown[] = [],
): unknown {
  // @debt A `this` equal to `apply` itself counts as no receiver, a tested contract with no stated reason.
  return applyWith(callback, this === apply ? undefined : this, args);
};

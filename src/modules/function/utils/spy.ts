import { isCallable } from "#modules/function/guards/isCallable.ts";
import { toFunction } from "#modules/function/utils/toFunction.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallSignature,
  CallThisParameterType,
} from "#types";

/**
 * The return type of `F`, or `undefined` when it is not callable.
 */
export type SafeReturnType<F> = [NonNullable<F>] extends [never]
  ? undefined
  : NonNullable<F> extends Callee
    ? CallReturnType<NonNullable<F>>
    : undefined;

/**
 * The parameters of `F`, or an empty tuple when it is not callable.
 */
export type SafeParameters<F> = [NonNullable<F>] extends [never]
  ? []
  : NonNullable<F> extends Callee
    ? Parameters<CallSignature<NonNullable<F>>>
    : [];

/**
 * Wraps `closure` to run hooks before and after each call, with its receiver
 * and arguments, the result first for `afterHook`. Hook results are ignored; a
 * nullish closure returns `undefined`.
 *
 * @pure
 */
export function spy<Closure extends Callee>(
  closure: Closure,
  beforeHook?: Callee<
    void,
    CallParameters<Closure>,
    CallThisParameterType<Closure>
  > | null,
  afterHook?: Callee<
    void,
    [result: CallReturnType<Closure>, ...args: CallParameters<Closure>],
    CallThisParameterType<Closure>
  > | null,
): CallSignature<Closure>;
export function spy<Closure extends Callee | null | undefined>(
  closure: Closure,
  beforeHook?: Callee<
    void,
    SafeParameters<Closure>,
    CallThisParameterType<Closure>
  > | null,
  afterHook?: Callee<
    void,
    [result: SafeReturnType<Closure>, ...args: SafeParameters<Closure>],
    CallThisParameterType<Closure>
  > | null,
): (
  this: CallThisParameterType<Closure>,
  ...args: SafeParameters<Closure>
) => SafeReturnType<Closure>;
export function spy(
  this: any,
  closure: any,
  before?: any,
  after?: any,
): (...args: any[]) => any {
  closure = isCallable(closure) ? toFunction(closure) : undefined;
  before = isCallable(before) ? toFunction(before) : undefined;
  after = isCallable(after) ? toFunction(after) : undefined;

  return function spied(this: any, ...args: any[]): any {
    if (before) {
      Reflect.apply(before, this, args);
    }

    const result = closure ? Reflect.apply(closure, this, args) : undefined;

    if (after) {
      Reflect.apply(after, this, [result, ...args]);
    }

    return result;
  };
}

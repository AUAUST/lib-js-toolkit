import { isCallable } from "#modules/function/guards/isCallable.ts";
import { applyWith } from "#modules/function/utils/applyWith.ts";
import type { Callee, CallReturnType, CallSignature } from "#types";

/**
 * A value, or a callable computing it.
 */
export type ResolvableValue<
  Result,
  Arguments extends readonly any[] = any,
  This = any,
> =
  | Result
  | Callee<Result, Arguments, This>;

/**
 * What `value` resolves `Value` to: the return type of a callable, or
 * the type itself.
 */
export type ResolvedValue<Value> = Value extends Callee
  ? CallReturnType<Value>
  : Value;

/**
 * `Input`, or `never` when it is a callable that cannot take `Arguments`
 * and `This`.
 */
export type ValueInput<Input, Arguments extends readonly any[], This> = Input &
  ([CallSignature<Input>] extends [(this: This, ...args: Arguments) => any]
    ? unknown
    : never);

/**
 * The type of `value`, whose own `call` and `apply` keep its inference.
 */
export interface ValueResolver {
  <Value, Arguments extends readonly any[], This = any>(
    this: This,
    input:
      | ((this: This, ...args: Arguments) => Value)
      | ResolvableValue<Value, Arguments, This>,
    ...args: Arguments
  ): Value;
  <Input, Arguments extends readonly any[], This = any>(
    this: This,
    input: ValueInput<Input, Arguments, This>,
    ...args: Arguments
  ): ResolvedValue<Input>;
  call<Value, Arguments extends readonly any[], This = any>(
    thisArg: This,
    input:
      | ((this: This, ...args: Arguments) => Value)
      | ResolvableValue<Value, Arguments, This>,
    ...args: Arguments
  ): Value;
  call<Input, Arguments extends readonly any[], This = any>(
    thisArg: This,
    input: ValueInput<Input, Arguments, This>,
    ...args: Arguments
  ): ResolvedValue<Input>;
  apply<Value, Arguments extends readonly any[], This = any>(
    thisArg: This,
    args: readonly [
      input:
        | ((this: This, ...args: Arguments) => Value)
        | ResolvableValue<Value, Arguments, This>,
      ...args: Arguments,
    ],
  ): Value;
  apply<Input, Arguments extends readonly any[], This = any>(
    thisArg: This,
    args: readonly [
      input: ValueInput<Input, Arguments, This>,
      ...args: Arguments,
    ],
  ): ResolvedValue<Input>;
}

/**
 * Resolves `input` by calling it with `args` and the forwarded receiver when it
 * is callable, or returns it as is.
 *
 * @pure
 */
export const value: ValueResolver = function value(
  this: any,
  input: unknown,
  ...args: unknown[]
): unknown {
  return isCallable(input) ? applyWith(input, this, args) : input;
};

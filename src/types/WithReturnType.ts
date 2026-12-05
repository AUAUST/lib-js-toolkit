import type { Fn } from "#types/Fn.ts";

export type WithReturnType<Return, Function extends Fn> = (
  this: ThisParameterType<Function>,
  ...args: Parameters<Function>
) => Return;

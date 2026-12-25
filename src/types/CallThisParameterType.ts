import type { Callable } from "#modules/protocol/types";

/**
 * The receiver a function or `Callable` declares, `unknown` when it declares none.
 */
export type CallThisParameterType<Target> = Target extends Callable<
  any,
  any,
  infer This
>
  ? This
  : Target extends (this: infer This, ...args: any[]) => any
    ? This
    : unknown;

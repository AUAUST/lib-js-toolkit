import type { Callable } from "#modules/protocol/types";
import type { Callee } from "#types/Callee.ts";

/**
 * The parameters of a function or `Callable`, as a read-only tuple.
 */
export type CallParameters<Target extends Callee> = Target extends Callable<
  any,
  infer Arguments
>
  ? Readonly<Arguments>
  : Target extends (...args: infer Arguments) => any
    ? Readonly<Arguments>
    : never;

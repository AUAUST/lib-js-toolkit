import type { callable } from "#modules/protocol/symbols";
import type { Callable } from "#modules/protocol/types";

/**
 * The function that calling `Target` runs: a `Callable`'s method or the function
 * itself, `never` for anything else.
 */
export type CallSignature<Target> = Target extends Callable
  ? Target[typeof callable]
  : Target extends (...args: any[]) => any
    ? Target
    : never;

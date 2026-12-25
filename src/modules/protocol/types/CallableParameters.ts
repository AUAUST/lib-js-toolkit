import type { Callable } from "#modules/protocol/types/Callable.ts";

/**
 * The parameters of a `Callable`, as a read-only tuple.
 */
export type CallableParameters<T extends Callable> = T extends Callable<
  any,
  infer Arguments
>
  ? Readonly<Arguments>
  : never;

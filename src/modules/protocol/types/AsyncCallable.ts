import type { Callable } from "#modules/protocol/types/Callable.ts";

/**
 * A `Callable` returning a promise.
 */
export type AsyncCallable<
  Return = any,
  Arguments extends readonly any[] = any[],
  This = any,
> = Callable<Promise<Return>, Arguments, This>;

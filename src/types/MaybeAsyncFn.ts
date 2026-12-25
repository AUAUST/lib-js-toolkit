import type { Fn } from "#types/Fn.ts";
import type { MaybePromise } from "#types/MaybePromise.ts";

/**
 * A function returning its result directly or in a promise.
 */
export type MaybeAsyncFn<
  Return = any,
  Arguments extends readonly any[] = any[],
  This = any,
> = Fn<MaybePromise<Return>, Arguments, This>;

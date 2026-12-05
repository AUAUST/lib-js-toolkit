import type { Callable } from "#modules/protocol/types/Callable.ts";
import type { Fn } from "#types/Fn.ts";
import type { MaybePromise } from "#types/MaybePromise.ts";

/**
 * A value that supports being called, either because it is a function or
 * implements the `Callable` protocol, and returns its result or a promise of it.
 */
export type MaybeAsyncCallee<
  Return = any,
  Arguments extends readonly any[] = any[],
  This = any,
> =
  | Callable<MaybePromise<Return>, Arguments, This>
  | Fn<MaybePromise<Return>, Arguments, This>;

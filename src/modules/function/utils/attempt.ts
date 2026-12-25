import { apply } from "#modules/function/utils/apply.ts";
import type { Callee, CallParameters, CallReturnType } from "#types";

/**
 * The outcome of an attempted call, discriminated by `success`.
 */
export type AttemptResult<Result> =
  | {
      success: true;
      result: Result;
      error: undefined;
    }
  | {
      success: false;
      result: undefined;
      error: unknown;
    };

/**
 * Calls `fn` with `args` and returns its result or the error it failed with. A
 * returned promise is not awaited: use `attemptAsync`.
 *
 * @pure
 */
export function attempt<Fn extends Callee>(
  fn: Fn,
  ...args: CallParameters<Fn>
): AttemptResult<CallReturnType<Fn>> {
  try {
    const result = apply(fn, args);

    return {
      success: true,
      result,
      error: undefined,
    };
  } catch (error) {
    return {
      success: false,
      result: undefined,
      error,
    };
  }
}

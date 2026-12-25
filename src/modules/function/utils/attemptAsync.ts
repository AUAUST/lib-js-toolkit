import { toPromise } from "#modules/async/utils/toPromise.ts";
import { apply } from "#modules/function/utils/apply.ts";
import type { AttemptResult } from "#modules/function/utils/attempt.ts";
import type { Callee, CallParameters, CallReturnType } from "#types";

/**
 * Calls `fn` with `args` and awaits its result, resolving to what it fulfilled
 * with, threw or rejected with; the returned promise never rejects.
 *
 * @pure
 */
export async function attemptAsync<Fn extends Callee>(
  fn: Fn,
  ...args: CallParameters<Fn>
): Promise<AttemptResult<Awaited<CallReturnType<Fn>>>> {
  try {
    const result = await toPromise(apply(fn, args));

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

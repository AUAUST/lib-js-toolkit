import { toPromise } from "#modules/async/utils/toPromise.ts";
import { applyWith } from "#modules/function/utils/applyWith.ts";
import type { AttemptResult } from "#modules/function/utils/attempt.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

/** @pure */
export async function attemptAsync<Fn extends Callee>(
  this: CallThisParameterType<Fn>,
  fn: Fn,
  ...args: CallParameters<Fn>
): Promise<AttemptResult<Awaited<CallReturnType<Fn>>>> {
  try {
    const result = await toPromise(applyWith(fn, this, args));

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

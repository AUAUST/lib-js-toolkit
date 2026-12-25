import { toPromise } from "#modules/async/utils/toPromise.ts";
import { applyWith } from "#modules/function/utils/applyWith.ts";
import type { MeasureResult } from "#modules/time/utils/measure.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

/**
 * Calls `callback` with the forwarded receiver and `args`, and times it until
 * its result settles. A failure rejects the promise, without timings.
 *
 * @observing
 */
export async function measureAsync<Callback extends Callee>(
  this: CallThisParameterType<Callback>,
  callback: Callback,
  ...args: CallParameters<Callback>
): Promise<MeasureResult<Awaited<CallReturnType<Callback>>>> {
  const start = performance.now();

  const result = await toPromise(applyWith(callback, this, args));

  const end = performance.now();

  return {
    result,
    start,
    end,
    duration: end - start,
  };
}

import { attemptAsync } from "#modules/function/utils/attemptAsync.ts";
import type { Callee, CallParameters, CallReturnType } from "#types";

/**
 * Calls `fn` with `args` and an `undefined` receiver and awaits its result,
 * resolving to `undefined` when the call fails or its promise rejects.
 *
 * @pure
 */
export async function tryCallAsync<Fn extends Callee>(
  fn: Fn,
  ...args: CallParameters<Fn>
): Promise<Awaited<CallReturnType<Fn>> | undefined> {
  const { result } = await attemptAsync(fn, ...args);

  return result;
}

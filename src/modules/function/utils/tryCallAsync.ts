import { attemptAsync } from "#modules/function/utils/attemptAsync.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

/**
 * Calls `fn` with the receiver and arguments and awaits its result, resolving to
 * `undefined` when the call fails or its promise rejects.
 *
 * @pure
 */
export async function tryCallAsync<Fn extends Callee>(
  this: CallThisParameterType<Fn>,
  fn: Fn,
  ...args: CallParameters<Fn>
): Promise<Awaited<CallReturnType<Fn>> | undefined> {
  const { result } = await attemptAsync.call(this, fn, ...args);

  return result;
}

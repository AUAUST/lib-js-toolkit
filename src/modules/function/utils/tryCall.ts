import { attempt } from "#modules/function/utils/attempt.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

/**
 * Calls `fn` with the receiver and arguments, returning `undefined` when
 * the call fails.
 *
 * @pure
 */
export function tryCall<Fn extends Callee>(
  this: CallThisParameterType<Fn>,
  fn: Fn,
  ...args: CallParameters<Fn>
): CallReturnType<Fn> | undefined {
  return attempt.call(this, fn, ...args).result;
}

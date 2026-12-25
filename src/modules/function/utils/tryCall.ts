import { apply } from "#modules/function/utils/apply.ts";
import type { Callee, CallParameters, CallReturnType } from "#types";

/**
 * Calls `fn` with `args` and an `undefined` receiver, returning `undefined`
 * when the call fails.
 *
 * @pure
 */
export function tryCall<Fn extends Callee>(
  fn: Fn,
  ...args: CallParameters<Fn>
): CallReturnType<Fn> | undefined {
  try {
    return apply(fn, args);
  } catch {
    return;
  }
}

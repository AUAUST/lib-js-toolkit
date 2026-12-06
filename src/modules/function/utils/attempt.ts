import { apply } from "#modules/function/utils/apply.ts";
import type { Callee, CallParameters, CallReturnType } from "#types";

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

/** @pure */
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

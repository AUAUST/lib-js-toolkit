import { applyWith } from "#modules/function/utils/applyWith.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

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
  this: CallThisParameterType<Fn>,
  fn: Fn,
  ...args: CallParameters<Fn>
): AttemptResult<CallReturnType<Fn>> {
  try {
    const result = applyWith(fn, this, args);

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

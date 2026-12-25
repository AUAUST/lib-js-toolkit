import { applyWith } from "#modules/function/utils/applyWith.ts";
import type {
  Callee,
  CallParameters,
  CallReturnType,
  CallThisParameterType,
} from "#types";

/**
 * What a measured call returned, with its `performance.now()` timestamps and
 * duration in milliseconds.
 */
export interface MeasureResult<Result> {
  readonly result: Result;
  readonly start: number;
  readonly end: number;
  readonly duration: number;
}

/**
 * Calls `callback` with the forwarded receiver and `args`, and times it. A
 * returned promise is not awaited: use `measureAsync`.
 *
 * @observing
 */
export function measure<Callback extends Callee>(
  this: CallThisParameterType<Callback>,
  callback: Callback,
  ...args: CallParameters<Callback>
): MeasureResult<CallReturnType<Callback>> {
  const start = performance.now();

  const result = applyWith(callback, this, args);

  const end = performance.now();

  return {
    result,
    start,
    end,
    duration: end - start,
  };
}

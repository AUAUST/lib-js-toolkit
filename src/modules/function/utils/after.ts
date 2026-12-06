import { toTimerDelay } from "#modules/function/internals/toTimerDelay.ts";
import { applyWith } from "#modules/function/utils/applyWith.ts";
import type { MaybeAsyncCallee } from "#types";

/**
 * Calls the callback after the delay in milliseconds, forwarding arguments
 * and `this`. Resolves with its result or rejects with its thrown error
 * or rejection reason.
 *
 * @throws {TypeError} synchronously when the delay is not a number
 * @throws {RangeError} synchronously when the delay is negative or exceeds
 * 2^31 - 1, `Infinity` included
 * @effectful
 */
export function after<Result, Arguments extends readonly any[], This>(
  this: This,
  callback: MaybeAsyncCallee<Result, Arguments, This>,
  delay: number,
  ...args: Arguments
): Promise<Result> {
  const wait = toTimerDelay(delay);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(applyWith(callback, this, args));
      } catch (error) {
        reject(error);
      }
    }, wait);
  });
}

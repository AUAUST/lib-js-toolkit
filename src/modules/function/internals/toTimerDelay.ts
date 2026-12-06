import { toDelay } from "#modules/function/internals/toDelay.ts";

const maxTimerDelay = 2 ** 31 - 1;

/**
 * Coerces a timing argument to milliseconds a timer can wait.
 *
 * @throws {TypeError} when the delay is not a number
 * @throws {RangeError} when the delay is negative or exceeds 2^31 - 1
 * @pure
 */
export function toTimerDelay(delay: number): number {
  const milliseconds = toDelay(delay);

  if (milliseconds > maxTimerDelay) {
    throw new RangeError(
      `A timer delay must not exceed ${maxTimerDelay} milliseconds.`,
      {
        cause: delay,
      },
    );
  }

  return milliseconds;
}

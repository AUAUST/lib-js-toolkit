import { after } from "#modules/function/utils/after.ts";
import { noop } from "#modules/general/utils/noop.ts";

/**
 * Resolves after the delay in milliseconds.
 *
 * @throws {TypeError} synchronously when the delay is not a number
 * @throws {RangeError} synchronously when the delay is negative or exceeds
 * 2^31 - 1, `Infinity` included
 * @effectful
 * @root
 */
export function sleep(delay: number): Promise<void> {
  return after(noop, delay);
}

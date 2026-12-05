import { after } from "#modules/function/utils/after.ts";
import { noop } from "#modules/general/utils/noop.ts";

/**
 * Resolves after the delay in milliseconds.
 *
 * @throws {TypeError} synchronously when the delay is not a number
 * @throws {RangeError} synchronously when the delay is negative
 * @root
 */
export function sleep(delay: number): Promise<void> {
  return after(noop, delay);
}

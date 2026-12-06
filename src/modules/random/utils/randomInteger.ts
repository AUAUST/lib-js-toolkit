import { assertIntegerBounds } from "#modules/random/internals/assertIntegerBounds.ts";
import { uniformInteger } from "#modules/random/internals/uniformInteger.ts";
import { randomUint32 } from "#modules/random/utils/randomUint32.ts";

/**
 * Returns a uniform integer in [min, max]. Draws from the host's
 * cryptographically secure generator (`crypto.getRandomValues`), with no
 * guarantee beyond the host's.
 *
 * @throws {RangeError} for unsafe bounds or spans.
 * @observing
 */
export function randomInteger(min: number, max: number): number {
  assertIntegerBounds(min, max);

  return uniformInteger(min, max, randomUint32);
}

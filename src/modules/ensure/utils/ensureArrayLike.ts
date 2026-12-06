import { assertArrayLike } from "#modules/assert/utils/assertArrayLike.ts";

/**
 * Returns the candidate when it is an array-like value.
 *
 * @throws {AssertionError} when the candidate is not an array-like value.
 * @pure
 */
export function ensureArrayLike<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & ArrayLike<unknown> {
  assertArrayLike(candidate, message);

  return candidate;
}

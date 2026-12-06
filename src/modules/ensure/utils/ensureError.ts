import { assertError } from "#modules/assert/utils/assertError.ts";

/**
 * Returns the candidate when it is an error.
 *
 * @throws {AssertionError} when the candidate is not an error.
 * @pure
 */
export function ensureError<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & Error {
  assertError(candidate, message);

  return candidate;
}

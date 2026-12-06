import { assertNotNullish } from "#modules/assert/utils/assertNotNullish.ts";

/**
 * Returns the candidate when it is not null or undefined.
 *
 * @throws {AssertionError} when the candidate is null or undefined.
 * @pure
 * @shorthand defined
 */
export function ensureNotNullish<Candidate>(
  candidate: Candidate,
  message?: string,
): NonNullable<Candidate> {
  assertNotNullish(candidate, message);

  return candidate;
}

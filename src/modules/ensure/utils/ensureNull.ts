import { assertNull } from "#modules/assert/utils/assertNull.ts";

/**
 * Returns the candidate when it is null.
 *
 * @throws {AssertionError} when the candidate is not null.
 * @pure
 */
export function ensureNull<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & null {
  assertNull(candidate, message);

  return candidate;
}

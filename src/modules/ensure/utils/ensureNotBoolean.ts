import { assertNotBoolean } from "#modules/assert/utils/assertNotBoolean.ts";

/**
 * Returns the candidate when it is not a boolean.
 *
 * @throws {AssertionError} when the candidate is a boolean.
 * @pure
 */
export function ensureNotBoolean<Candidate>(
  candidate: Candidate,
  message?: string,
): Exclude<Candidate, boolean> {
  assertNotBoolean(candidate, message);

  return candidate;
}

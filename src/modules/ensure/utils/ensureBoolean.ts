import { assertBoolean } from "#modules/assert/utils/assertBoolean.ts";

/**
 * Returns the candidate when it is a boolean.
 *
 * @throws {AssertionError} when the candidate is not a boolean.
 * @pure
 */
export function ensureBoolean<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & boolean {
  assertBoolean(candidate, message);

  return candidate;
}

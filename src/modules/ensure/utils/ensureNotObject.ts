import { assertNotObject } from "#modules/assert/utils/assertNotObject.ts";

/**
 * Returns the candidate when it is not an object.
 *
 * @throws {AssertionError} when the candidate is an object.
 */
export function ensureNotObject<Candidate>(
  candidate: Candidate,
  message?: string,
): Exclude<Candidate, object> {
  assertNotObject(candidate, message);

  return candidate;
}

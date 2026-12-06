import { assertObject } from "#modules/assert/utils/assertObject.ts";

/**
 * Returns the candidate when it is an object.
 *
 * @throws {AssertionError} when the candidate is not an object.
 * @pure
 */
export function ensureObject<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & object {
  assertObject(candidate, message);

  return candidate;
}

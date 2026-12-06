import { assertEmptyString } from "#modules/assert/utils/assertEmptyString.ts";
import type { EmptyString } from "#types";

/**
 * Returns the candidate when it is `""`.
 *
 * @throws {AssertionError} when the candidate is not `""`.
 * @pure
 */
export function ensureEmptyString<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & EmptyString {
  assertEmptyString(candidate, message);

  return candidate;
}

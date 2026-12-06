import { assertBlankString } from "#modules/assert/utils/assertBlankString.ts";
import type { BlankString } from "#types";

/**
 * Returns the candidate when it is a string whose `trim()` is `""`.
 *
 * @throws {AssertionError} when the candidate is not a string whose
 * `trim()` is `""`.
 * @pure
 */
export function ensureBlankString<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & BlankString {
  assertBlankString(candidate, message);

  return candidate;
}

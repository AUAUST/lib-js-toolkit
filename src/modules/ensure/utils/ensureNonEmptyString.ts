import { assertNonEmptyString } from "#modules/assert/utils/assertNonEmptyString.ts";
import type { NonEmptyString } from "#types";

/**
 * Returns the candidate when it is a string other than `""`.
 *
 * @throws {AssertionError} when the candidate is not a string other than `""`.
 * @pure
 */
export function ensureNonEmptyString<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & NonEmptyString<Candidate & string> {
  assertNonEmptyString(candidate, message);

  return candidate;
}

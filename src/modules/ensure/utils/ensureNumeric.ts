import { assertNumeric } from "#modules/assert/utils/assertNumeric.ts";
import type { TypeNames } from "#types";

/**
 * Returns the candidate when it is a number or bigint.
 *
 * @throws {AssertionError} when the candidate is neither a number nor a bigint.
 * @pure
 */
export function ensureNumeric<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & TypeNames["numeric"] {
  assertNumeric(candidate, message);

  return candidate;
}

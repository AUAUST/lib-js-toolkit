import { assertScalar } from "#modules/assert/utils/assertScalar.ts";
import type { TypeNames } from "#types";

/**
 * Returns the candidate when it is a scalar.
 *
 * @throws {AssertionError} when the candidate is not a scalar.
 * @pure
 */
export function ensureScalar<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & TypeNames["scalar"] {
  assertScalar(candidate, message);

  return candidate;
}

import { assertBigInt } from "#modules/assert/utils/assertBigInt.ts";

/**
 * Returns the candidate when it is a bigint.
 *
 * @throws {AssertionError} when the candidate is not a bigint.
 * @pure
 */
export function ensureBigInt<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & bigint {
  assertBigInt(candidate, message);

  return candidate;
}

import { assertArray } from "#modules/assert/utils/assertArray.ts";
import type { ArrayMember } from "#modules/array/types";

/**
 * Returns the candidate when it is an array, typed as its array members, keeping
 * their item types and readonly-ness, and `unknown` as `any[]`.
 *
 * @throws {AssertionError} when the candidate is not an array.
 * @pure
 */
export function ensureArray<Candidate>(
  candidate: Candidate,
  message?: string,
): ArrayMember<Candidate> {
  assertArray(candidate, message);

  return candidate;
}

import { assertIterable } from "#modules/assert/utils/assertIterable.ts";

/**
 * Returns the candidate when it is iterable.
 *
 * @throws {AssertionError} when the candidate is not iterable.
 * @pure
 */
export function ensureIterable<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & Iterable<unknown> {
  assertIterable(candidate, message);

  return candidate;
}

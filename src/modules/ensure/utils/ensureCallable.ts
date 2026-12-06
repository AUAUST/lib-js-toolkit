import { assertCallable } from "#modules/assert/utils/assertCallable.ts";
import type { Callee } from "#types";

/**
 * Returns the candidate when it is a callable.
 *
 * @throws {AssertionError} when the candidate is not a callable.
 * @pure
 */
export function ensureCallable<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & Callee {
  assertCallable(candidate, message);

  return candidate;
}

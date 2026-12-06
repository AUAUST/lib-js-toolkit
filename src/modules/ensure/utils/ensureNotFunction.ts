import { assertNotFunction } from "#modules/assert/utils/assertNotFunction.ts";
import type { UnknownFn } from "#types";

/**
 * Returns the candidate when it is not a function.
 *
 * @throws {AssertionError} when the candidate is a function.
 * @pure
 */
export function ensureNotFunction<Candidate>(
  candidate: Candidate,
  message?: string,
): Exclude<Candidate, UnknownFn> {
  assertNotFunction(candidate, message);

  return candidate;
}

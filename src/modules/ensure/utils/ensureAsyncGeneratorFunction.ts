import { assertAsyncGeneratorFunction } from "#modules/assert/utils/assertAsyncGeneratorFunction.ts";
import type { Fn } from "#types";

/**
 * Returns the candidate when it is an async generator function.
 *
 * @throws {AssertionError} when the candidate is not an async generator function.
 * @pure
 */
export function ensureAsyncGeneratorFunction<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & Fn<AsyncGenerator> {
  assertAsyncGeneratorFunction(candidate, message);

  return candidate;
}

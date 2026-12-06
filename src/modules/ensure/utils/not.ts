import { AssertionError } from "#errors/AssertionError.ts";
import type { Guard } from "#modules/ensure/internals/Guard.ts";

/**
 * Returns the candidate when the guard fails.
 *
 * @throws {AssertionError} when the guard passes.
 * @pure
 */
export function not<Candidate, Guarded>(
  guard: Guard<Guarded>,
  candidate: Candidate,
  message = "Expected the guard to fail.",
): Exclude<Candidate, Guarded> {
  if (guard(candidate)) {
    throw new AssertionError(message);
  }

  return candidate as Exclude<Candidate, Guarded>;
}

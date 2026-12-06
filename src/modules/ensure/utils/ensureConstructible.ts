import { assertConstructible } from "#modules/assert/utils/assertConstructible.ts";
import type { Constructor } from "#types";

/**
 * Returns the candidate when it is a constructor.
 *
 * @throws {AssertionError} when the candidate is not a constructor.
 * @pure
 */
export function ensureConstructible<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & Constructor {
  assertConstructible(candidate, message);

  return candidate;
}

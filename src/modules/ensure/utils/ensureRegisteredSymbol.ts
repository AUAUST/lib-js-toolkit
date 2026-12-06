import { assertRegisteredSymbol } from "#modules/assert/utils/assertRegisteredSymbol.ts";

/**
 * Returns the candidate when it is a registered symbol.
 *
 * @throws {AssertionError} when the candidate is not a registered symbol.
 * @pure
 */
export function ensureRegisteredSymbol<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & symbol {
  assertRegisteredSymbol(candidate, message);

  return candidate;
}

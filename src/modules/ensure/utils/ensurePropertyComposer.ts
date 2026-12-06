import { assertPropertyComposer } from "#modules/assert/utils/assertPropertyComposer.ts";
import type { PropertyComposer } from "#modules/composer/utils/propertyComposer.ts";

/**
 * Returns the candidate when it is a property composer.
 *
 * @throws {AssertionError} when the candidate is not a property composer.
 * @pure
 */
export function ensurePropertyComposer<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & PropertyComposer {
  assertPropertyComposer(candidate, message);

  return candidate;
}

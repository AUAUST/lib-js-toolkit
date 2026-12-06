import { assertPrimitive } from "#modules/assert/utils/assertPrimitive.ts";
import type { Primitive } from "#types";

/**
 * Returns the candidate when it is a primitive.
 *
 * @throws {AssertionError} when the candidate is not a primitive.
 * @pure
 */
export function ensurePrimitive<Candidate>(
  candidate: Candidate,
  message?: string,
): Candidate & Primitive {
  assertPrimitive(candidate, message);

  return candidate;
}

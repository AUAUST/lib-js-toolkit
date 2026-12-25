import type { NonEmptyString } from "#types";

/**
 * Checks for any string but `""`; a whitespace-only string passes.
 *
 * @pure
 */
export function isNonEmptyString<Candidate>(
  candidate: Candidate,
): candidate is Candidate & NonEmptyString<Candidate & string> {
  return typeof candidate === "string" && candidate !== "";
}

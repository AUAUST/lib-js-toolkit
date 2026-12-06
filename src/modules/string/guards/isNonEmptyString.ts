import type { NonEmptyString } from "#types";

/** @pure */
export function isNonEmptyString<Candidate>(
  candidate: Candidate,
): candidate is Candidate & NonEmptyString<Candidate & string> {
  return typeof candidate === "string" && candidate !== "";
}

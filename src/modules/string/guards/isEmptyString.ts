import type { EmptyString } from "#types";

/** @pure */
export function isEmptyString(candidate: unknown): candidate is EmptyString {
  return candidate === "";
}

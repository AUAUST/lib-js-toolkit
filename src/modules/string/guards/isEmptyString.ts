import type { EmptyString } from "#types";

/**
 * Checks for `""` only; a whitespace-only string fails.
 *
 * @pure
 */
export function isEmptyString(candidate: unknown): candidate is EmptyString {
  return candidate === "";
}

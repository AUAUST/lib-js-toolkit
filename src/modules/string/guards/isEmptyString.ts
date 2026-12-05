import type { EmptyString } from "#types";

export function isEmptyString(candidate: unknown): candidate is EmptyString {
  return candidate === "";
}

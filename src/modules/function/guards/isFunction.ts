import type { UnknownFn } from "#types";

/** @pure */
export function isFunction(candidate: unknown): candidate is UnknownFn {
  return typeof candidate === "function";
}

import type { UnknownFn } from "#types";

export function isFunction(candidate: unknown): candidate is UnknownFn {
  return typeof candidate === "function";
}

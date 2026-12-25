import type { UnknownFn } from "#types";

/**
 * Checks for any function, classes included; objects implementing the `Callable`
 * protocol fail, unlike with `isCallable`.
 *
 * @pure
 */
export function isFunction(candidate: unknown): candidate is UnknownFn {
  return typeof candidate === "function";
}

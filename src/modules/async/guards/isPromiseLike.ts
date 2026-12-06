import { isMethod } from "#modules/function/guards/isMethod.ts";

/**
 * Checks for an object or function with a function-valued `then` property.
 *
 * @pure
 */
export function isPromiseLike<Value>(
  candidate: Value | PromiseLike<Value>,
): candidate is PromiseLike<Value> {
  return isMethod(candidate, "then");
}

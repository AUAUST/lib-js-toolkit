import { isFunction } from "#modules/function/guards/isFunction.ts";
import { callableMethod } from "#modules/function/internals/callableMethod.ts";
import type { Callee } from "#types";

/** @pure */
export function isCallable(candidate: unknown): candidate is Callee {
  return isFunction(candidate) || callableMethod(candidate) !== undefined;
}

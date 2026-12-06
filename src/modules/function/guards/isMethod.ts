import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { get } from "#modules/object/utils/get.ts";
import type { MethodName, UnknownFn } from "#types";

/**
 * Checks for an object or function with a function-valued property, own or
 * inherited, under `method`. A candidate whose type declares the method keeps
 * its type; any other narrows to an object holding the method.
 *
 * @pure
 */
export function isMethod<Target extends object>(
  candidate: Target,
  method: MethodName<Target>,
): boolean;
export function isMethod<Method extends PropertyKey>(
  candidate: unknown,
  method: Method,
): candidate is {
  [key in Method]: UnknownFn;
};
export function isMethod(candidate: unknown, method: PropertyKey): boolean {
  return isContainer(candidate) && isFunction(get(candidate, method));
}

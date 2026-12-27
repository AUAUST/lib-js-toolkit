import { isFunction } from "#modules/function/guards/isFunction.ts";
import { callableMethod } from "#modules/internal/utils/callableMethod.ts";
import type { Fn } from "#types";

/**
 * Resolves a callable to a function, `undefined` for anything else. A function
 * comes back as is; the function of a `Callable` passes it itself when called
 * without a receiver.
 *
 * @pure
 */
export function resolveCallable(value: unknown): Fn | undefined {
  const method = callableMethod(value);

  if (method) {
    return function callable(this: unknown, ...args: any[]) {
      return Reflect.apply(method, this === undefined ? value : this, args);
    };
  }

  return isFunction(value) ? value : undefined;
}

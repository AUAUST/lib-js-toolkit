import { isFunction } from "#modules/function/guards/isFunction.ts";
import { callMethod } from "#modules/function/utils/callMethod.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";

/**
 * Resolves the "method name or callback" argument of a helper to one callback:
 * a callback is returned as is, a method name calls that method of each
 * value with `args`.
 *
 * @throws {TypeError} when `method` is neither a function nor a property key.
 * @pure
 */
export function toMethodCaller<Value = unknown>(
  method: PropertyKey | ((value: Value, index: number) => unknown),
  args: readonly unknown[] = [],
): (value: Value, index: number) => unknown {
  if (isFunction(method)) {
    return method;
  }

  if (!isPropertyKey(method)) {
    throw new TypeError("Expected a function or a method name.");
  }

  return (value) => callMethod<any, PropertyKey>(value, method, ...args);
}

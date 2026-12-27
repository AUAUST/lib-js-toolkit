import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { resolveCallable } from "#modules/internal/utils/resolveCallable.ts";

/**
 * Resolves the "method name or callback" argument of a helper to one callback:
 * a callback is returned as is, a method name calls that method of each
 * value with `args`.
 *
 * @throws {TypeError} when `method` is neither a function nor a property key, or
 * names no method of a value.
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

  return (value: any) => {
    const resolved = resolveCallable(value[method]);

    if (resolved === undefined) {
      throw new TypeError(`${String(method)} is not a method`);
    }

    return Reflect.apply(resolved, value, args);
  };
}

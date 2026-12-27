import { isFunction } from "#modules/function/guards/isFunction.ts";
import { callable } from "#modules/protocol/symbols";
import { implementsProtocol } from "#modules/protocol/utils/implementsProtocol.ts";
import type { Fn } from "#types";

/**
 * Returns the function `value` holds under the `callable` protocol, `undefined`
 * when it holds none or anything else.
 *
 * @pure
 */
export function callableMethod(value: unknown): Fn | undefined {
  if (!implementsProtocol(callable, value)) {
    return;
  }

  const method: unknown = value[callable];

  return isFunction(method) ? method : undefined;
}

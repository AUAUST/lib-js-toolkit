import { callWith } from "#modules/function/utils/callWith.ts";
import type { Callee } from "#types";

/**
 * Calls `callback` with `value` and the forwarded receiver, then returns `value`,
 * ignoring the callback's result.
 *
 * @pure
 */
export function tap<V, This = any>(
  this: This,
  value: V,
  callback: Callee<void, [value: V], This>,
): V {
  callWith(callback, this, value);

  return value;
}

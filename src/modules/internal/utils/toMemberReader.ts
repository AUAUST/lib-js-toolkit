import { memberValue } from "#modules/general/utils/memberValue.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { resolveCallable } from "#modules/internal/utils/resolveCallable.ts";
import type { Callee } from "#types";

/**
 * Resolves the "property name or callback" argument of a helper to one callback:
 * a callback is resolved to a function, a property name reads that member of each
 * value, calling it when it is a method, and gives `undefined` for a nullish
 * value. The callback keeps its own parameters after the value.
 *
 * @throws {TypeError} when `member` is neither callable nor a property key.
 * @pure
 */
export function toMemberReader<Value = unknown>(
  member: PropertyKey | Callee<unknown, [value: Value]>,
): (value: Value) => unknown;
export function toMemberReader<Value = unknown>(
  member: PropertyKey | Callee<unknown, [value: Value, index: number]>,
): (value: Value, index: number) => unknown;
export function toMemberReader<Value = unknown>(
  member: PropertyKey | Callee<unknown, [value: Value, index: number]>,
): (value: Value, index: number) => unknown {
  const callback = resolveCallable(member);

  if (callback) {
    return callback;
  }

  if (!isPropertyKey(member)) {
    throw new TypeError("Expected a function or a property name.");
  }

  return (value) => memberValue<any, PropertyKey>(value, member);
}

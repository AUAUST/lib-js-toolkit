import { isFunction } from "#modules/function/guards/isFunction.ts";
import { memberValue } from "#modules/general/utils/memberValue.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";

/**
 * Resolves the "property name or callback" argument of a helper to one callback:
 * a callback is returned as is, a property name reads that member of each value,
 * calling it when it is a method, and gives `undefined` for a nullish value. The
 * callback keeps its own parameters after the value.
 *
 * @throws {TypeError} when `member` is neither a function nor a property key.
 * @pure
 */
export function toMemberReader<Value = unknown>(
  member: PropertyKey | ((value: Value) => unknown),
): (value: Value) => unknown;
export function toMemberReader<Value = unknown>(
  member: PropertyKey | ((value: Value, index: number) => unknown),
): (value: Value, index: number) => unknown;
export function toMemberReader<Value = unknown>(
  member: PropertyKey | ((value: Value, index: number) => unknown),
): (value: Value, index: number) => unknown {
  if (isFunction(member)) {
    return member;
  }

  if (!isPropertyKey(member)) {
    throw new TypeError("Expected a function or a property name.");
  }

  return (value) => memberValue<any, PropertyKey>(value, member);
}

import type { PropertyValue } from "#types";

/**
 * Reads a property, inherited ones included; a nullish target returns `undefined`.
 *
 * @pure
 */
export function get<Target, Key extends PropertyKey>(
  target: Target,
  key: Key,
): PropertyValue<Target, Key>;
export function get<Value = unknown>(target: unknown, key: PropertyKey): Value;
export function get(target: any, key: PropertyKey): any {
  return target?.[key];
}

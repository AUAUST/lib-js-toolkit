import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import type { PropertyValue } from "#types";

/**
 * Reads an own property; an inherited or missing one returns `undefined`.
 *
 * @pure
 */
export function getOwn<Target extends {}, Key extends PropertyKey>(
  target: Target,
  key: Key,
): PropertyValue<Target, Key> | undefined;
export function getOwn<Value>(target: {}, key: PropertyKey): Value | undefined;
export function getOwn(
  target: Record<PropertyKey, unknown>,
  key: PropertyKey,
): unknown {
  if (hasOwn(target, key)) {
    return target[key];
  }
}

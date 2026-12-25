import {
  value,
  type ResolvedValue,
  type ValueInput,
} from "#modules/general/utils/value.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import { set } from "#modules/object/utils/set.ts";
import type { InitializedProperty } from "#types";

/**
 * Returns an own property, even `undefined`, or sets it to `fallback`, called
 * with the key when callable, and returns that.
 *
 * @pure
 */
export function getOrSet<Target extends object, Key extends PropertyKey, Value>(
  target: Target,
  key: Key,
  fallback: (key: Key) => Value,
): InitializedProperty<Target, Key, Value>;
export function getOrSet<
  Target extends object,
  Key extends PropertyKey,
  Fallback,
>(
  target: Target,
  key: Key,
  fallback: ValueInput<Fallback, [Key], undefined>,
): InitializedProperty<Target, Key, ResolvedValue<Fallback>>;
export function getOrSet(
  target: Record<PropertyKey, unknown>,
  key: PropertyKey,
  fallback: unknown,
) {
  if (hasOwn(target, key)) {
    return target[key];
  }

  const resolved = value(fallback, key);

  set(target, key, resolved);

  return resolved;
}

import type { Assigned } from "#types";

/**
 * Assigns a property in place, running setters, and returns the target
 * typed with it.
 *
 * @confined
 */
export function set<Target extends object, Key extends PropertyKey, Value>(
  target: Target,
  key: Key,
  value: Value,
): Assigned<Target, [Record<Key, Value>]>;
export function set(
  target: Record<PropertyKey, unknown>,
  key: PropertyKey,
  value: unknown,
): unknown {
  target[key] = value;

  return target;
}

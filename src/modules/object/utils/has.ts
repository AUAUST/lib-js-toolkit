import { toObject } from "#modules/object/utils/toObject.ts";

/**
 * Checks for a property, own or inherited, even when its value is `undefined`.
 * Primitives are read as their wrapper; a nullish target fails.
 *
 * @pure
 */
export function has<Target, Key extends PropertyKey>(
  target: Target,
  key: Key,
): target is Target & Record<Key, unknown>;
export function has(target: any, key: PropertyKey): boolean {
  return target != null && key in toObject(target);
}

import { toObject } from "#modules/object/utils/toObject.ts";

/** @pure */
export function has<Target, Key extends PropertyKey>(
  target: Target,
  key: Key,
): target is Target & Record<Key, unknown>;
export function has(target: any, key: PropertyKey): boolean {
  return target != null && key in toObject(target);
}

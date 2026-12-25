import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { setOwn } from "#modules/object/internals/setOwn.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import type { PropertyValue, ToRecordKey } from "#types";

/**
 * Deletes own properties from the target. A single key returns its value, or
 * `undefined` when it is not an own property; a list of keys returns a new object
 * of the pulled own entries, skipping missing and inherited keys.
 *
 * @confined
 */
export function pull<Target extends object, const Key extends PropertyKey>(
  target: Target,
  key: Key,
): PropertyValue<Target, Key, unknown> | undefined;
export function pull<
  Target extends object,
  const Keys extends readonly PropertyKey[],
>(
  target: Target,
  keys: Keys,
): {
  -readonly [
    Key in keyof Target as ToRecordKey<Key> extends ToRecordKey<Keys[number]>
      ? Key
      : never
  ]?: Target[Key];
};
export function pull(
  target: Record<PropertyKey, unknown>,
  keyOrKeys: PropertyKey | readonly PropertyKey[],
): unknown {
  if (isPropertyKey(keyOrKeys)) {
    return hasOwn(target, keyOrKeys) ? take(target, keyOrKeys) : undefined;
  }

  const pulled: Record<PropertyKey, unknown> = {};

  for (const key of keyOrKeys) {
    if (hasOwn(target, key)) {
      setOwn(pulled, key, take(target, key));
    }
  }

  return pulled;
}

function take(target: Record<PropertyKey, unknown>, key: PropertyKey): unknown {
  const value = target[key];

  delete target[key];

  return value;
}

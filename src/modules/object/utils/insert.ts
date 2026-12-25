import { StateError } from "#errors";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import { set } from "#modules/object/utils/set.ts";
import type { Assigned } from "#types";

/**
 * Sets `value` under `key` and returns `target`. Only an own property makes the
 * key taken: an inherited one is shadowed.
 *
 * @throws {StateError} When `target` already owns `key`, leaving it unchanged.
 * @confined
 */
export function insert<Target extends object, Key extends PropertyKey, Value>(
  target: Target,
  key: Key,
  value: Value,
): Assigned<Target, [Record<Key, Value>]> {
  if (hasOwn(target, key)) {
    throw new StateError(`Key "${String(key)}" is already set.`);
  }

  return set(target, key, value);
}

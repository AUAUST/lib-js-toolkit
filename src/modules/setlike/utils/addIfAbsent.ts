import type { SetLike } from "#modules/setlike/types";

/**
 * Adds `value` to `set` unless `set.has(value)`, and returns whether it did, so
 * a loop can skip, refuse or stop on what it already met.
 *
 * @confined
 */
export function addIfAbsent<Value>(set: SetLike<Value>, value: Value): boolean {
  if (set.has(value)) {
    return false;
  }

  set.add(value);

  return true;
}

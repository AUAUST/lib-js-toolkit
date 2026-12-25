import { StateError } from "#errors";
import { toStringOrTag } from "#modules/string/utils/toStringOrTag.ts";
import type { SetLike } from "#modules/setlike/types";

/**
 * Adds `value` to `set` and returns `set`.
 *
 * @throws {StateError} When `set.has(value)`, leaving `set` unchanged.
 * @confined
 */
export function insert<Target extends SetLike<Value>, Value>(
  set: Target,
  value: Value,
): Target {
  if (set.has(value)) {
    throw new StateError(
      `Value "${toStringOrTag(value)}" is already in the set.`,
    );
  }

  set.add(value);

  return set;
}

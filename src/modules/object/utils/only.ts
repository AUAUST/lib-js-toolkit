import { only as onlyItem } from "#modules/array/utils/only.ts";
import { entries } from "#modules/object/utils/entries.ts";
import type { ObjectEntry } from "#types";

/**
 * Returns the only own enumerable string-keyed entry of an object as a
 * `[key, value]` pair, or `undefined` when it has none or several; symbol
 * keys are ignored.
 *
 * @throws {TypeError} when the target is nullish.
 * @pure
 */
export function only<Target extends {}>(
  target: Target,
): ObjectEntry<Target> | undefined {
  return onlyItem(entries(target));
}

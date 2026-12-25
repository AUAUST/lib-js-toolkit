import { entries } from "#modules/object/utils/entries.ts";
import { keys } from "#modules/object/utils/keys.ts";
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
  return keys(target).length === 1 ? entries(target)[0] : undefined;
}

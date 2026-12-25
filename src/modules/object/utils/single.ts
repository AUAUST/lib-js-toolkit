import { entries } from "#modules/object/utils/entries.ts";
import { keys } from "#modules/object/utils/keys.ts";
import type { ObjectEntry } from "#types";

/**
 * Returns the only own enumerable string-keyed entry of an object as a
 * `[key, value]` pair; symbol keys are ignored.
 *
 * @throws {TypeError} when the target is nullish.
 * @throws {RangeError} when the object has no such entry or several.
 * @pure
 */
export function single<Target extends {}>(target: Target): ObjectEntry<Target> {
  const { length } = keys(target);

  if (length !== 1) {
    throw new RangeError(
      `Expected exactly one entry, found ${length === 0 ? "none" : "several"}.`,
    );
  }

  return entries(target)[0];
}

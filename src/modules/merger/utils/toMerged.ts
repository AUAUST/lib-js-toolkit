import { mergeInto } from "#modules/merger/internals/mergeInto.ts";
import type { Merged } from "#types";

/**
 * Merges `sources` into a new ordinary object, as `merge({}, ...sources)`: the
 * first source holding a key decides its kind. Sources never mutate.
 *
 * @pure
 * @native variant Object.assign
 */
export function toMerged<Sources extends readonly unknown[]>(
  ...sources: Sources
): Merged<{}, Sources>;
export function toMerged(...sources: unknown[]): object {
  return mergeInto({}, sources);
}

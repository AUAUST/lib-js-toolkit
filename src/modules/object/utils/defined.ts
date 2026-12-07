import { isNotUndefined } from "#modules/guard/guards/isNotUndefined.ts";
import { filter } from "#modules/object/utils/filter.ts";
import type { EntriesWithout } from "#modules/object/internals/EntriesWithout.ts";

/**
 * `Target` without its `undefined` values.
 */
export type WithoutUndefined<Target> = EntriesWithout<
  Target,
  undefined,
  { [Key in keyof Target]-?: Exclude<Target[Key], undefined> }
>;

/**
 * Returns a new plain object holding the own enumerable entries, string and
 * symbol keyed, whose value is not `undefined`, written as own data properties.
 * Never mutates `target`.
 *
 * @pure
 */
export function defined<Target extends object>(
  target: Target,
): WithoutUndefined<Target>;
export function defined(
  target: Record<PropertyKey, unknown>,
): Record<PropertyKey, unknown> {
  return filter(target, isNotUndefined);
}

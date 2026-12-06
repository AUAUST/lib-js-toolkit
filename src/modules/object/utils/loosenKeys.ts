import type { LooseRecord, Maybe } from "#types";

/**
 * Returns the object itself, typed as a record whose string and numeric keys
 * widen to `string` and symbol keys to `symbol`, values keeping their union.
 * Only the type changes. A nullish object returns `undefined`.
 *
 * @pure
 */
export function loosenKeys<Target extends object>(
  object: Target,
): LooseRecord<Target>;
export function loosenKeys<Target extends object>(
  object: Maybe<Target>,
): LooseRecord<Target> | undefined;
export function loosenKeys(object: Maybe<object>): object | undefined {
  return object ?? undefined;
}

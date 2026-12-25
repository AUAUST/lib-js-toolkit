import { assign } from "#modules/object/utils/assign.ts";
import { freeze } from "#modules/object/utils/freeze.ts";
import type { Assigned } from "#types";

/**
 * What `finalize` returns: a function type as is, any other with read-only
 * properties.
 */
export type Finalized<Target> = Target extends Function
  ? Target
  : Readonly<Target>;

/**
 * Assigns the sources to `target` in order, then freezes and returns it; nested
 * objects stay mutable.
 *
 * @confined
 */
export function finalize<
  Target extends object,
  Sources extends readonly unknown[],
>(target: Target, ...sources: Sources): Finalized<Assigned<Target, Sources>>;
export function finalize(target: object, ...sources: unknown[]): object {
  return freeze(assign(target, ...sources));
}

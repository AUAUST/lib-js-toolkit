import { assign } from "#modules/object/utils/assign.ts";
import { freeze } from "#modules/object/utils/freeze.ts";
import type { Assigned } from "#types";

export type Finalized<Target> = Target extends Function
  ? Target
  : Readonly<Target>;

/** @confined */
export function finalize<
  Target extends object,
  Sources extends readonly unknown[],
>(target: Target, ...sources: Sources): Finalized<Assigned<Target, Sources>>;
export function finalize(target: object, ...sources: unknown[]): object {
  return freeze(assign(target, ...sources));
}

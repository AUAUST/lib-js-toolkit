import type { IsAny } from "#types/IsAny.ts";
import type { Simplify } from "#types/Simplify.ts";

/**
 * `Target` with `Properties` replacing its own of the same key. A function type
 * keeps its signatures.
 */
export type Extended<Target, Properties> = IsAny<
  Target | Properties,
  any,
  Target extends Function
    ? Target & Simplify<Properties>
    : Simplify<Omit<Target, keyof Properties> & Properties>
>;

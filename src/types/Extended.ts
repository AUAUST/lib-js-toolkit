import type { IsAny } from "#types/IsAny.ts";
import type { Simplify } from "#types/Simplify.ts";

export type Extended<Target, Properties> = IsAny<
  Target | Properties,
  any,
  Target extends Function
    ? Target & Simplify<Properties>
    : Simplify<Omit<Target, keyof Properties> & Properties>
>;

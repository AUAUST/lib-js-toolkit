import type { IfAny } from "#types/IfAny.ts";
import type { Simplify } from "#types/Simplify.ts";

export type Extended<Target, Properties> = IfAny<
  Target | Properties,
  any,
  Target extends Function
    ? Target & Simplify<Properties>
    : Simplify<Omit<Target, keyof Properties> & Properties>
>;

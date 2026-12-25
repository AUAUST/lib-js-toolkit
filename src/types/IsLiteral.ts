import type { IsNumberLiteral } from "#types/IsNumberLiteral.ts";
import type { IsStringLiteral } from "#types/IsStringLiteral.ts";
import type { IsSymbolLiteral } from "#types/IsSymbolLiteral.ts";

/**
 * Resolves to `IfTrue` when `T` is a literal or a unique symbol, else to
 * `IfFalse`, each member of a union on its own. Template patterns do not
 * count as literals.
 */
export type IsLiteral<
  T,
  IfTrue = true,
  IfFalse = IfTrue extends true ? false : never,
> = T extends string
  ? IsStringLiteral<T, IfTrue, IfFalse>
  : T extends number
    ? IsNumberLiteral<T, IfTrue, IfFalse>
    : T extends symbol
      ? IsSymbolLiteral<T, IfTrue, IfFalse>
      : T extends boolean
        ? IfTrue
        : T extends bigint
          ? bigint extends T
            ? IfFalse
            : IfTrue
          : IfFalse;

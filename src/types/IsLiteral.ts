import type { IsNumberLiteral } from "#types/IsNumberLiteral.ts";
import type { IsStringLiteral } from "#types/IsStringLiteral.ts";
import type { IsSymbolLiteral } from "#types/IsSymbolLiteral.ts";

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

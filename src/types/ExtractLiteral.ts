import type { IsLiteral } from "#types/IsLiteral.ts";

export type ExtractLiteral<T> = T extends infer U
  ? IsLiteral<U> extends true
    ? U
    : never
  : never;

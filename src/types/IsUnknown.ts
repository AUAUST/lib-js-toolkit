import type { IsAny } from "#types/IsAny.ts";

export type IsUnknown<
  T,
  IfTrue = true,
  IfFalse = IfTrue extends true ? false : never,
> = IsAny<T> extends true ? IfFalse : unknown extends T ? IfTrue : IfFalse;

import type { IsUnknown } from "#types/IsUnknown.ts";

export type IfUnknown<T, Unknown, NotUnknown = T> = IsUnknown<
  T,
  Unknown,
  NotUnknown
>;

import type { IsNever } from "#types/IsNever.ts";

export type IfNever<T, Never, NotNever = T> = IsNever<T, Never, NotNever>;

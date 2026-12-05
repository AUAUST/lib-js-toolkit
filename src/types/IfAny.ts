import type { IsAny } from "#types/IsAny.ts";

export type IfAny<T, Any, NotAny = T> = IsAny<T, Any, NotAny>;

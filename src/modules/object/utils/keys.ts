import type { ObjectKey } from "#types";

/** @pure */
export const keys: <Target extends {}>(
  target: Target,
) => ObjectKey<Target>[] = Object.keys;

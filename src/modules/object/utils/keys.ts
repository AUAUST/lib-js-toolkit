import type { ObjectKey } from "#types";

export const keys: <Target extends {}>(
  target: Target,
) => ObjectKey<Target>[] = Object.keys;

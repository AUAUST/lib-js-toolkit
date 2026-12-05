import type { ObjectEntry } from "#types";

export const entries: <Target extends {}>(
  target: Target,
) => ObjectEntry<Target>[] = Object.entries;

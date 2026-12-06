import type { ObjectEntry } from "#types";

/** @pure */
export const entries: <Target extends {}>(
  target: Target,
) => ObjectEntry<Target>[] = Object.entries;

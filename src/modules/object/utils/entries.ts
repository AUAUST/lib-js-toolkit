import type { ObjectEntry } from "#types";

/**
 * @pure
 * @native equal Object.entries
 */
export const entries: <Target extends {}>(
  target: Target,
) => ObjectEntry<Target>[] = Object.entries;

import type { ObjectKey } from "#types";

/**
 * @pure
 * @native equal Object.keys
 */
export const keys: <Target extends {}>(
  target: Target,
) => ObjectKey<Target>[] = Object.keys;

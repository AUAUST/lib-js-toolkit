import type { ObjectValue } from "#types";

/**
 * @pure
 * @native equal Object.values
 */
export const values: <Target extends {}>(
  target: Target,
) => ObjectValue<Target>[] = Object.values;

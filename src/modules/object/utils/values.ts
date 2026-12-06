import type { ObjectValue } from "#types";

/** @pure */
export const values: <Target extends {}>(
  target: Target,
) => ObjectValue<Target>[] = Object.values;

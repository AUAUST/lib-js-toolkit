import type { ObjectValue } from "#types";

export const values: <Target extends {}>(
  target: Target,
) => ObjectValue<Target>[] = Object.values;

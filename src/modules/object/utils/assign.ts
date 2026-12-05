import type { Assigned } from "#types";

/** @confined */
export const assign: <
  Target extends object,
  Sources extends readonly unknown[],
>(
  target: Target,
  ...sources: Sources
) => Assigned<Target, Sources> = Object.assign;

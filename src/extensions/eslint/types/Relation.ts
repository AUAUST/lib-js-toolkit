import type { relations } from "#extensions/relations/constants";

/**
 * A helper covering a native, as the map of relations states it.
 */
export type Relation = (typeof relations)[keyof typeof relations][number];

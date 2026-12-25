import type { EmptyMember } from "#types/EmptyMember.ts";

/**
 * `Value` narrowed to what `empty` accepts, each member of a union on its own.
 */
export type EmptyValueOf<Value> = Value extends unknown
  ? Value & EmptyMember<Value>
  : never;

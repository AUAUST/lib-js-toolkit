import type { EmptyMember } from "#types/EmptyMember.ts";

export type EmptyValueOf<Value> = Value extends unknown
  ? Value & EmptyMember<Value>
  : never;

import type { Emptiable } from "#modules/protocol/types";

/**
 * The common values `empty` accepts; whitespace-only strings, which it accepts
 * too, are left out.
 */
export type EmptyValue =
  | ""
  | []
  | Record<string, never>
  | Map<any, never>
  | Set<never>
  | null
  | undefined
  | Emptiable<true>;

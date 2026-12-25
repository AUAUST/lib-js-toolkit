import type { IsNever } from "#types/IsNever.ts";
import type { StringToNumber } from "#types/StringToNumber.ts";

/**
 * `Key` with a numeric string turned into its number, any other key as is.
 */
export type ToArrayKey<Key extends PropertyKey> = Key extends symbol | number
  ? Key
  : Key extends string
    ? StringToNumber<Key> extends infer Index
      ? IsNever<Index, Key, Index>
      : never
    : Key;

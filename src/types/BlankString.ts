import type { Whitespace } from "#types/Whitespace.ts";

/**
 * The strings of `Value` that are empty or only whitespace. For `string` itself,
 * whitespace is only required first.
 */
export type BlankString<Value extends string = string> = Value extends ""
  ? Value
  : Value extends `${infer First}${infer Rest}`
    ? First extends Whitespace
      ? `${First}${BlankString<Rest>}`
      : never
    : Value & ("" | `${Whitespace}${string}`);

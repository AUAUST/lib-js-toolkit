import type { CamelCasedWords } from "#modules/string/types/CamelCasedWords.ts";
import type { SplitWords } from "#modules/string/types/SplitWords.ts";
import type { Joined } from "#types";

/**
 * The result of `toCamelCase` for `Value`; `string` when `Value` is
 * out of precision.
 */
export type CamelCased<Value extends string> = Joined<
  CamelCasedWords<SplitWords<Value>>,
  ""
>;

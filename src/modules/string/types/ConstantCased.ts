import type { SplitWords } from "#modules/string/types/SplitWords.ts";
import type { Joined } from "#types";

type UppercaseWords<Words extends readonly string[]> = {
  [Index in keyof Words]: Uppercase<Words[Index]>;
};

/**
 * The result of `toConstantCase` for `Value`; `string` when `Value` is
 * out of precision.
 */
export type ConstantCased<Value extends string> = Joined<
  UppercaseWords<SplitWords<Value>>,
  "_"
>;

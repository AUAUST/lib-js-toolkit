import type { SplitWords } from "#modules/string/types/SplitWords.ts";
import type { Joined } from "#types";

/**
 * The result of `toConstantCase` for `Value`; `string` when `Value` is
 * out of precision.
 */
export type ConstantCased<Value extends string> = Joined<
  SplitWords<Value>,
  "_"
> extends infer Snake extends string
  ? string extends Snake
    ? string
    : Uppercase<Snake>
  : never;

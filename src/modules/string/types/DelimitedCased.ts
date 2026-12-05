import type { SplitWords } from "#modules/string/types/SplitWords.ts";
import type { Joined } from "#types";

/**
 * The result of `toDelimitedCase` for `Value` and `Delimiter`; `string` when
 * either is out of precision.
 */
export type DelimitedCased<
  Value extends string,
  Delimiter extends string,
> = Joined<SplitWords<Value>, Delimiter>;

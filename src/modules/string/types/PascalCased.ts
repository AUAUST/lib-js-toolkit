import type { CapitalizedJoinedWords } from "#modules/string/internals/CapitalizedJoinedWords.ts";

/**
 * The result of `toPascalCase` for `Value`; `string` when `Value` is
 * out of precision.
 */
export type PascalCased<Value extends string> = CapitalizedJoinedWords<
  Value,
  ""
>;

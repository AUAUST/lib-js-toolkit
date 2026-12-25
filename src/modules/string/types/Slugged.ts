import type { LowercaseJoinedWords } from "#modules/string/internals/LowercaseJoinedWords.ts";

/**
 * The result of `toSlug` for `Value`; `string` when `Value` is out of precision.
 */
export type Slugged<Value extends string> = LowercaseJoinedWords<Value, "-">;

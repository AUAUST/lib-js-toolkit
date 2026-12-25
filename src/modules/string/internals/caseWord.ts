import { lowercaseIn } from "#modules/string/internals/lowercaseIn.ts";
import { uppercaseFirst } from "#modules/string/internals/uppercaseFirst.ts";
import type { WordCaseOptions } from "#modules/string/types";

/**
 * Lowercases a word under resolved options, uppercasing its first character
 * when `capitalized`.
 *
 * @pure
 */
export function caseWord(
  word: string,
  locale: WordCaseOptions["locale"],
  capitalized: boolean | undefined,
): string {
  const lowered = lowercaseIn(word, locale);

  return capitalized === true ? uppercaseFirst(lowered, locale) : lowered;
}

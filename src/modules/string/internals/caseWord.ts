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
  const lowered = locale == null
    ? word.toLowerCase()
    : word.toLocaleLowerCase(locale);

  return capitalized === true ? uppercaseFirst(lowered, locale) : lowered;
}

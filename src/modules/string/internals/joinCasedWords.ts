import { join } from "#modules/array/utils/join.ts";
import { map } from "#modules/array/utils/map.ts";
import { caseWord } from "#modules/string/internals/caseWord.ts";
import type { WordCaseOptions } from "#modules/string/types";

/**
 * Cases each word with resolved options and joins them with `delimiter`.
 *
 * @pure
 */
export function joinCasedWords(
  words: readonly string[],
  delimiter: string,
  { locale, capitalized }: WordCaseOptions,
): string {
  return join(
    map(words, (word) => {
      return caseWord(word, locale, capitalized);
    }),
    delimiter,
  );
}

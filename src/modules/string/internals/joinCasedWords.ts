import { join } from "#modules/array/utils/join.ts";
import { map } from "#modules/array/utils/map.ts";
import { toWordCase } from "#modules/string/utils/toWordCase.ts";
import type { WordCaseOptions } from "#modules/string/types/WordCaseOptions.ts";

/**
 * Cases each word through `toWordCase` with `options` and joins them
 * with `delimiter`.
 *
 * @pure
 */
export function joinCasedWords(
  words: readonly string[],
  delimiter: string,
  options: WordCaseOptions,
): string {
  return join(
    map(words, (word) => {
      return toWordCase(word, options);
    }),
    delimiter,
  );
}

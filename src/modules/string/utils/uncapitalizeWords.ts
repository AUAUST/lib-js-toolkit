import { mapWordInitials } from "#modules/string/internals/mapWordInitials.ts";
import { toLowerCase } from "#modules/string/utils/toLowerCase.ts";
import type { Maybe } from "#types";

/**
 * Lowercases the first code point of each whitespace-separated word, keeping
 * whitespace as given; a nullish string returns `undefined`.
 *
 * @pure
 */
export function uncapitalizeWords(string: string): string;
export function uncapitalizeWords(string: null | undefined): undefined;
export function uncapitalizeWords(string: Maybe<string>): string | undefined;
export function uncapitalizeWords(string: Maybe<string>): string | undefined {
  if (string != null) {
    return mapWordInitials(string, (initial) => toLowerCase(initial));
  }
}

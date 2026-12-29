import { mapWordInitials } from "#modules/string/internals/mapWordInitials.ts";
import { toUpperCase } from "#modules/string/utils/toUpperCase.ts";
import type { Maybe } from "#types";

/**
 * Uppercases the first code point of each whitespace-separated word, keeping
 * whitespace as given; a nullish string returns `undefined`.
 *
 * @pure
 */
export function capitalizeWords(string: string): string;
export function capitalizeWords(string: null | undefined): undefined;
export function capitalizeWords(string: Maybe<string>): string | undefined;
export function capitalizeWords(string: Maybe<string>): string | undefined {
  if (string != null) {
    return mapWordInitials(string, (initial) => toUpperCase(initial));
  }
}

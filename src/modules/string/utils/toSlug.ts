import { flag } from "#modules/general/utils/flag.ts";
import { joinCasedWords } from "#modules/string/internals/joinCasedWords.ts";
import { splitWords } from "#modules/string/utils/splitWords.ts";
import type { CasingOptions, Slugged } from "#modules/string/types";
import type { Maybe, OptionsOrField } from "#types";

/**
 * Converts the string to a URL slug: words split through `splitWords`, accents
 * removed through `unaccent` unless `unaccent` is `false`, lowercased following
 * `locale`, joined with `-` and normalized to NFC, so canonically equivalent
 * strings give the same slug. A nullish string returns `undefined`.
 *
 * `locale` may be passed alone in place of the options.
 *
 * @pure
 * @shorthand slug
 * @root
 */
export function toSlug<Value extends string>(string: Value): Slugged<Value>;
export function toSlug(
  string: string,
  options?: OptionsOrField<CasingOptions, "locale">,
): string;
export function toSlug(
  string: null | undefined,
  options?: OptionsOrField<CasingOptions, "locale">,
): undefined;
export function toSlug(
  string: Maybe<string>,
  options?: OptionsOrField<CasingOptions, "locale">,
): string | undefined;
export function toSlug(
  string: Maybe<string>,
  optionsOrField?: OptionsOrField<CasingOptions, "locale">,
): string | undefined {
  if (string == null) {
    return;
  }

  const options = flag<CasingOptions, "locale">(optionsOrField, "locale");

  const casing = { ...options, unaccent: options.unaccent ?? true };

  return joinCasedWords(splitWords(string, casing), "-", casing).normalize(
    "NFC",
  );
}

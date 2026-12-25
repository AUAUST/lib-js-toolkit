import { flag } from "#modules/general/utils/flag.ts";
import { caseWord } from "#modules/string/internals/caseWord.ts";
import type { WordCased, WordCaseOptions } from "#modules/string/types";
import type { Maybe, OptionsOrField } from "#types";

/**
 * Lowercases the string following `locale`, then uppercases its first code point
 * when `capitalized` is set; a nullish string returns `undefined`.
 *
 * `locale` may be passed alone in place of the options.
 *
 * @pure
 * @root
 */
export function toWordCase<Value extends string>(
  string: Value,
  options?: {
    /**
     * Whether to uppercase the first code point.
     */
    readonly capitalized?: false;
    /**
     * The locale of the case rules, the default ones when omitted.
     */
    readonly locale?: undefined;
  },
): WordCased<Value>;
export function toWordCase<Value extends string>(
  string: Value,
  options: {
    /**
     * Whether to uppercase the first code point.
     */
    readonly capitalized: true;
    /**
     * The locale of the case rules, the default ones when omitted.
     */
    readonly locale?: undefined;
  },
): WordCased<Value, true>;
export function toWordCase(
  string: string,
  options?: OptionsOrField<WordCaseOptions, "locale">,
): string;
export function toWordCase(
  string: null | undefined,
  options?: OptionsOrField<WordCaseOptions, "locale">,
): undefined;
export function toWordCase(
  string: Maybe<string>,
  options?: OptionsOrField<WordCaseOptions, "locale">,
): string | undefined;
export function toWordCase(
  string: Maybe<string>,
  optionsOrField?: OptionsOrField<WordCaseOptions, "locale">,
): string | undefined {
  if (string == null) {
    return;
  }

  const {
    locale,
    capitalized,
  } = flag<WordCaseOptions, "locale">(optionsOrField, "locale");

  return caseWord(string, locale, capitalized);
}

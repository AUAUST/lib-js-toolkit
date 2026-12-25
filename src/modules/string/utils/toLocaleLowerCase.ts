import { lowercaseIn } from "#modules/string/internals/lowercaseIn.ts";
import { resolveOptions } from "#modules/string/internals/resolveOptions.ts";
import type { LocaleOptions } from "#modules/string/types";
import type { Maybe, OptionsOrField } from "#types";

/**
 * Returns the string in lowercase following `locale`, locale-independently
 * when it is omitted rather than with the host's locale; a nullish string
 * returns `undefined`.
 *
 * `locale` may be passed alone in place of the options.
 *
 * @pure
 * @native nullsafe String.prototype.toLocaleLowerCase
 */
export function toLocaleLowerCase(
  string: string,
  options?: OptionsOrField<LocaleOptions, "locale">,
): string;
export function toLocaleLowerCase(
  string: null | undefined,
  options?: OptionsOrField<LocaleOptions, "locale">,
): undefined;
export function toLocaleLowerCase(
  string: Maybe<string>,
  options?: OptionsOrField<LocaleOptions, "locale">,
): string | undefined;
export function toLocaleLowerCase(
  string: Maybe<string>,
  optionsOrField?: OptionsOrField<LocaleOptions, "locale">,
): string | undefined {
  if (string == null) {
    return;
  }

  const {
    locale,
  } = resolveOptions<LocaleOptions, "locale">(optionsOrField, "locale");

  return lowercaseIn(string, locale);
}

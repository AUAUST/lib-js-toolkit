import type { LocaleOptions } from "#modules/string/types";

/**
 * Converts `string` to upper case by the rules of `locale`, or by the
 * locale-insensitive ones when it is nullish.
 *
 * @pure
 */
export function uppercaseIn(
  string: string,
  locale: LocaleOptions["locale"],
): string {
  return locale == null
    ? string.toUpperCase()
    : string.toLocaleUpperCase(locale);
}

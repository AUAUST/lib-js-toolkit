import type { LocaleOptions } from "#modules/string/types";

/**
 * Converts `string` to lower case by the rules of `locale`, or by the
 * locale-insensitive ones when it is nullish.
 *
 * @pure
 */
export function lowercaseIn(
  string: string,
  locale: LocaleOptions["locale"],
): string {
  return locale == null
    ? string.toLowerCase()
    : string.toLocaleLowerCase(locale);
}

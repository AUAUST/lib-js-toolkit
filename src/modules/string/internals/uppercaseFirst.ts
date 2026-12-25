import type { LocaleOptions } from "#modules/string/types";

/**
 * Uppercases the first code point of the string following `locale`, keeping an
 * astral character whole.
 *
 * @pure
 */
export function uppercaseFirst(
  string: string,
  locale?: LocaleOptions["locale"],
): string {
  const [first = ""] = string;

  const uppercased = locale == null
    ? first.toUpperCase()
    : first.toLocaleUpperCase(locale);

  return uppercased + string.slice(first.length);
}

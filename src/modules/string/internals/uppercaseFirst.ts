import { uppercaseIn } from "#modules/string/internals/uppercaseIn.ts";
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

  return uppercaseIn(first, locale) + string.slice(first.length);
}

import { toLocaleUpperCase } from "#modules/string/utils/toLocaleUpperCase.ts";
import type { LocaleOptions } from "#modules/string/types/LocaleOptions.ts";

/**
 * Uppercases the first code point of the string following `locale`, keeping an
 * astral character whole.
 *
 * @pure
 */
export function uppercaseFirst(
  string: string,
  options?: LocaleOptions,
): string {
  const [first = ""] = string;

  return toLocaleUpperCase(first, options) + string.slice(first.length);
}

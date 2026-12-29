import { flag } from "#modules/general/utils/flag.ts";
import { charClassPattern } from "#modules/string/internals/charClassPattern.ts";
import { trailingRunPattern } from "#modules/string/internals/trailingRunPattern.ts";
import type { TrimOptions } from "#modules/string/types";
import type { Maybe, OptionsOrField } from "#types";

/**
 * Removes whitespace, or the `chars` characters, from both ends. A nullish
 * string returns `undefined`.
 *
 * `chars` may be passed alone in place of the options.
 *
 * @pure
 * @native nullsafe String.prototype.trim
 */
export function trim(
  string: string,
  options?: OptionsOrField<TrimOptions, "chars">,
): string;
export function trim(
  string: null | undefined,
  options?: OptionsOrField<TrimOptions, "chars">,
): undefined;
export function trim(
  string: Maybe<string>,
  options?: OptionsOrField<TrimOptions, "chars">,
): string | undefined;
export function trim(
  string: Maybe<string>,
  optionsOrField?: OptionsOrField<TrimOptions, "chars">,
): string | undefined {
  if (string == null) {
    return;
  }

  const { chars } = flag<TrimOptions, "chars">(optionsOrField, "chars");

  if (chars == null) {
    return string.trim();
  }

  const charClass = charClassPattern(chars);
  const trailingRun = trailingRunPattern(charClass);

  return string.replace(new RegExp(`^${charClass}+|${trailingRun}`, "gu"), "");
}

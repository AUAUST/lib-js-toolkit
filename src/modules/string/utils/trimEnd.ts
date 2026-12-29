import { flag } from "#modules/general/utils/flag.ts";
import { charClassPattern } from "#modules/string/internals/charClassPattern.ts";
import { trailingRunPattern } from "#modules/string/internals/trailingRunPattern.ts";
import type { TrimOptions } from "#modules/string/types";
import type { Maybe, OptionsOrField } from "#types";

/**
 * Removes whitespace, or the `chars` characters, from the end. A nullish string
 * returns `undefined`.
 *
 * `chars` may be passed alone in place of the options.
 *
 * @pure
 * @native nullsafe String.prototype.trimEnd
 */
export function trimEnd(
  string: string,
  options?: OptionsOrField<TrimOptions, "chars">,
): string;
export function trimEnd(
  string: null | undefined,
  options?: OptionsOrField<TrimOptions, "chars">,
): undefined;
export function trimEnd(
  string: Maybe<string>,
  options?: OptionsOrField<TrimOptions, "chars">,
): string | undefined;
export function trimEnd(
  string: Maybe<string>,
  optionsOrField?: OptionsOrField<TrimOptions, "chars">,
): string | undefined {
  if (string == null) {
    return;
  }

  const { chars } = flag<TrimOptions, "chars">(optionsOrField, "chars");

  if (chars == null) {
    return string.trimEnd();
  }

  const trailingRun = trailingRunPattern(charClassPattern(chars));

  return string.replace(new RegExp(trailingRun, "gu"), "");
}

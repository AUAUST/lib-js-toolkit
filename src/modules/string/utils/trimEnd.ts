import { charRunPattern } from "#modules/string/internals/charRunPattern.ts";
import { resolveOptions } from "#modules/string/internals/resolveOptions.ts";
import type { TrimOptions } from "#modules/string/types/TrimOptions.ts";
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

  const {
    chars,
  } = resolveOptions<TrimOptions, "chars">(optionsOrField, "chars");

  if (chars == null) {
    return string.trimEnd();
  }

  const charRun = charRunPattern(chars);

  return string.replace(new RegExp(`${charRun}$`, "gu"), "");
}

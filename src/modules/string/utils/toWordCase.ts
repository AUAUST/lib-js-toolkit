import { resolveOptions } from "#modules/string/internals/resolveOptions.ts";
import { toLocaleLowerCase } from "#modules/string/utils/toLocaleLowerCase.ts";
import { toLocaleUpperCase } from "#modules/string/utils/toLocaleUpperCase.ts";
import type { WordCased } from "#modules/string/types/WordCased.ts";
import type { WordCaseOptions } from "#modules/string/types/WordCaseOptions.ts";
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
    readonly capitalized?: false;
    readonly locale?: undefined;
  },
): WordCased<Value>;
export function toWordCase<Value extends string>(
  string: Value,
  options: {
    readonly capitalized: true;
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

  const options = resolveOptions<WordCaseOptions, "locale">(
    optionsOrField,
    "locale",
  );

  const lowered = toLocaleLowerCase(string, options);

  if (options.capitalized !== true) {
    return lowered;
  }

  // @debt Repeats `capitalize`'s first-code-point split because `capitalize` takes no locale; a locale-aware `capitalize` would own it.
  const [first = ""] = lowered;

  return toLocaleUpperCase(first, options) + lowered.slice(first.length);
}

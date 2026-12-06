import { joinCasedWords } from "#modules/string/internals/joinCasedWords.ts";
import { resolveOptions } from "#modules/string/internals/resolveOptions.ts";
import { splitWords } from "#modules/string/utils/splitWords.ts";
import type { CasingOptions } from "#modules/string/types/CasingOptions.ts";
import type { PascalCased } from "#modules/string/types/PascalCased.ts";
import type { Maybe, OptionsOrField } from "#types";

/**
 * Converts the string to PascalCase, splitting through `splitWords`, which
 * drops characters that are neither letters, marks nor digits, and casing words
 * following `locale`; a nullish string returns `undefined`.
 *
 * `locale` may be passed alone in place of the options.
 *
 * @pure
 * @shorthand pascal
 * @root
 */
export function toPascalCase<Value extends string>(
  string: Value,
): PascalCased<Value>;
export function toPascalCase(
  string: string,
  options?: OptionsOrField<CasingOptions, "locale">,
): string;
export function toPascalCase(
  string: null | undefined,
  options?: OptionsOrField<CasingOptions, "locale">,
): undefined;
export function toPascalCase(
  string: Maybe<string>,
  options?: OptionsOrField<CasingOptions, "locale">,
): string | undefined;
export function toPascalCase(
  string: Maybe<string>,
  optionsOrField?: OptionsOrField<CasingOptions, "locale">,
): string | undefined {
  if (string == null) {
    return;
  }

  const options = resolveOptions<CasingOptions, "locale">(
    optionsOrField,
    "locale",
  );

  return joinCasedWords(splitWords(string, options), "", {
    ...options,
    capitalized: true,
  });
}

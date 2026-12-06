import { join } from "#modules/array/utils/join.ts";
import { map } from "#modules/array/utils/map.ts";
import { resolveOptions } from "#modules/string/internals/resolveOptions.ts";
import { splitWords } from "#modules/string/utils/splitWords.ts";
import { toWordCase } from "#modules/string/utils/toWordCase.ts";
import type { CamelCased } from "#modules/string/types/CamelCased.ts";
import type { CasingOptions } from "#modules/string/types/CasingOptions.ts";
import type { Maybe, OptionsOrField } from "#types";

/**
 * Converts the string to camelCase, splitting through `splitWords`, which drops
 * characters that are neither letters, marks nor digits, and casing words
 * following `locale`; a nullish string returns `undefined`.
 *
 * `locale` may be passed alone in place of the options.
 *
 * @pure
 * @shorthand camel
 * @root
 */
export function toCamelCase<Value extends string>(
  string: Value,
): CamelCased<Value>;
export function toCamelCase(
  string: string,
  options?: OptionsOrField<CasingOptions, "locale">,
): string;
export function toCamelCase(
  string: null | undefined,
  options?: OptionsOrField<CasingOptions, "locale">,
): undefined;
export function toCamelCase(
  string: Maybe<string>,
  options?: OptionsOrField<CasingOptions, "locale">,
): string | undefined;
export function toCamelCase(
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

  const words = splitWords(string, options);

  return join(
    map(words, (word, index) => {
      return toWordCase(word, { ...options, capitalized: index > 0 });
    }),
    "",
  );
}

import { isArray } from "#modules/array/guards/isArray.ts";
import { entries } from "#modules/object/utils/entries.ts";
import { isString } from "#modules/string/guards/isString.ts";
import type { ReplaceEachOptions } from "#modules/string/types/ReplaceEachOptions.ts";
import type { Maybe } from "#types";

/**
 * Applies each replacement in entry order, every one on the previous result.
 * Replacements are a record of substrings, or pairs whose first item is a
 * substring or a regex; replacements are inserted literally, without `$` patterns.
 * A nullish string returns `undefined`.
 *
 * @pure
 */
export function replaceEach(
  string: string,
  replacements: ReplaceEachReplacements,
  options?: ReplaceEachOptions,
): string;
export function replaceEach(
  string: null | undefined,
  replacements: ReplaceEachReplacements,
  options?: ReplaceEachOptions,
): undefined;
export function replaceEach(
  string: Maybe<string>,
  replacements: ReplaceEachReplacements,
  options?: ReplaceEachOptions,
): string | undefined;
export function replaceEach(
  string: Maybe<string>,
  replacements: ReplaceEachReplacements,
  options: ReplaceEachOptions = {},
): string | undefined {
  if (string == null) {
    return;
  }

  const pairs = isArray(replacements) ? replacements : entries(replacements);

  let result = string;

  for (const [pattern, replacement] of pairs) {
    result = options.all && isString(pattern)
      ? result.replaceAll(pattern, () => replacement)
      : result.replace(pattern, () => replacement);
  }

  return result;
}

/**
 * Replacements of `replaceEach`: a record from substrings to replacements, or
 * ordered pairs of a substring or regex and its replacement.
 */
export type ReplaceEachReplacements =
  | Readonly<Record<string, string>>
  | readonly (readonly [pattern: string | RegExp, replacement: string])[];

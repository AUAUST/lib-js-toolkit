import { join } from "#modules/array/utils/join.ts";
import { splitSeparatorOptions } from "#modules/string/internals/splitSeparatorOptions.ts";
import type { SeparatorOptions } from "#modules/string/types/SeparatorOptions.ts";
import type { Maybe } from "#types";

/**
 * Appends the parts to the string, joined by the `separator` of a last options
 * argument. Empty parts are kept. A nullish string returns `undefined`.
 *
 * @pure
 * @native variant String.prototype.concat
 */
export function concat(
  string: string,
  ...parts: [...parts: string[], options: SeparatorOptions] | string[]
): string;
export function concat(
  string: null | undefined,
  ...parts: [...parts: string[], options: SeparatorOptions] | string[]
): undefined;
export function concat(
  string: Maybe<string>,
  ...parts: [...parts: string[], options: SeparatorOptions] | string[]
): string | undefined;
export function concat(
  string: Maybe<string>,
  ...parts: [...parts: string[], options: SeparatorOptions] | string[]
): string | undefined {
  if (string == null) {
    return;
  }

  const [strings, separator] = splitSeparatorOptions(parts);

  return join([string, ...strings], separator);
}

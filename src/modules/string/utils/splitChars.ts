import { once } from "#modules/function/utils/once.ts";
import { isString } from "#modules/string/guards/isString.ts";
import type { Maybe } from "#types";

const segmenter = /* @__PURE__ */ once(() => {
  return new Intl.Segmenter(undefined, { granularity: "grapheme" });
});

/**
 * Splits the string into user-perceived characters, keeping combining marks,
 * joined emojis and flags whole. A nullish string returns `undefined`.
 *
 * @throws {TypeError} When `string` is neither a string nor nullish.
 * @pure
 * @shorthand chars
 */
export function splitChars(string: string): string[];
export function splitChars(string: null | undefined): undefined;
export function splitChars(string: Maybe<string>): string[] | undefined;
export function splitChars(string: Maybe<string>): string[] | undefined {
  if (string == null) {
    return;
  }

  if (!isString(string)) {
    throw new TypeError("Expected a string.");
  }

  const chars: string[] = [];

  for (const { segment } of segmenter().segment(string)) {
    chars.push(segment);
  }

  return chars;
}

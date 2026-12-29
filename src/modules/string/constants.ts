import { freeze } from "#modules/object/utils/freeze.ts";

/**
 * Splits a string around whitespace runs, keeping each run as a separate part.
 */
export const whitespaceRunPattern = /* @__PURE__ */ freeze(/(\s+)/u);

/**
 * Letters `unaccent` spells out, since canonical decomposition leaves them whole.
 */
export const unaccentLigatures: Readonly<
  Record<string, string>
> = /* @__PURE__ */ freeze({
  Œ: "OE",
  œ: "oe",
  Æ: "AE",
  æ: "ae",
  ß: "ss",
});

/**
 * Matches a combining mark.
 */
export const combiningMarkPattern = /* @__PURE__ */ freeze(/\p{M}/u);

/**
 * Matches a word boundary: a run of characters that are neither letters, marks
 * nor digits, a lowercase to uppercase change, the end of an uppercase run before
 * a capitalized word, and either side of a digit run.
 */
export const wordBoundaryPattern = /* @__PURE__ */ freeze(
  /[^\p{L}\p{M}\p{N}]+|(?<=\p{Ll})(?=\p{Lu})|(?<=\p{Lu})(?=\p{Lu}\p{Ll})|(?<=\p{N})(?=\P{N})|(?<=\P{N})(?=\p{N})/u,
);

/**
 * Matches an apostrophe, which `splitWords` removes without breaking the word.
 */
export const apostrophePattern = /* @__PURE__ */ freeze(/['’]/u);

/**
 * Matches the run of ASCII digits ending a string, tried only from a run's first
 * digit so a long run elsewhere costs linear time.
 *
 * @pure
 */
export const trailingDigitsPattern = /* @__PURE__ */ freeze(/(?<!\d)\d+$/u);

import { escapeRegExp } from "#modules/string/utils/escapeRegExp.ts";

/**
 * Returns the regex source matching a run of the characters of `chars`,
 * each taken literally.
 *
 * @pure
 */
export function charRunPattern(chars: string): string {
  return `[${escapeRegExp(chars)}]+`;
}

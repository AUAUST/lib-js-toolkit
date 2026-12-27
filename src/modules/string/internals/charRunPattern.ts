/**
 * Returns the source, for a regex with the `u` flag, matching a run of the
 * characters of `chars`, each taken literally.
 *
 * @pure
 */
export function charRunPattern(chars: string): string {
  const escaped = Array.from(chars, (character) => {
    return String.raw`\u{${character.codePointAt(0)?.toString(16)}}`;
  });

  return `[${escaped.join("")}]+`;
}

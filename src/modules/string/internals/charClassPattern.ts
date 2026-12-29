/**
 * Returns the source, for a regex with the `u` flag, matching one of the
 * characters of `chars`, each taken literally.
 *
 * @pure
 */
export function charClassPattern(chars: string): string {
  const escaped = Array.from(chars, (character) => {
    return String.raw`\u{${character.codePointAt(0)?.toString(16)}}`;
  });

  return `[${escaped.join("")}]`;
}

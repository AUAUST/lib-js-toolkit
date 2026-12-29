/**
 * Replaces the first code point of each whitespace-separated word with what
 * `mapper` returns for it, keeping whitespace as given.
 *
 * @pure
 */
export function mapWordInitials(
  string: string,
  mapper: (initial: string) => string,
): string {
  return string.replaceAll(/(?<!\S)\S/gu, (initial) => mapper(initial));
}

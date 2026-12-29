/**
 * Returns the source, for a regex with the `u` flag, matching the run of
 * `charClass` ending a string, tried only from a run's first character so a long
 * run elsewhere costs linear time.
 *
 * @pure
 */
export function trailingRunPattern(charClass: string): string {
  return `(?<!${charClass})${charClass}+$`;
}

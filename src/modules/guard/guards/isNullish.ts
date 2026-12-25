/**
 * Checks for `null` or `undefined`; other falsy values fail.
 *
 * @pure
 */
export function isNullish(candidate: unknown): candidate is null | undefined {
  return candidate == null;
}

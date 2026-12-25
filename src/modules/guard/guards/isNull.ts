/**
 * Checks for `null` only; `undefined` fails.
 *
 * @pure
 */
export function isNull(candidate: unknown): candidate is null {
  return candidate === null;
}

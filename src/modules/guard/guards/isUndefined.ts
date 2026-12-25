/**
 * Checks for `undefined` only; `null` fails.
 *
 * @pure
 */
export function isUndefined(candidate: unknown): candidate is undefined {
  return candidate === undefined;
}

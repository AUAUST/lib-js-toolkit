import { value } from "#modules/general/utils/value.ts";

/**
 * Resolves the branch `accepted` selects with the candidate and `thisArg`, an
 * `undefined` `whenTrue` to the candidate itself.
 *
 * @pure
 */
export function resolveBranch(
  thisArg: unknown,
  accepted: boolean,
  candidate: unknown,
  whenTrue: unknown,
  whenFalse: unknown,
): unknown {
  if (!accepted) {
    return value.call(thisArg, whenFalse, candidate);
  }

  return whenTrue === undefined
    ? candidate
    : value.call(thisArg, whenTrue, candidate);
}

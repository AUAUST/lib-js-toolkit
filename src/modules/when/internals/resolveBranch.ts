import { value } from "#modules/general/utils/value.ts";

/**
 * Resolves the branch `accepted` selects with the candidate and `thisArg`, a
 * nullish `whenTrue` to the candidate itself.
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

  return whenTrue == null
    ? candidate
    : value.call(thisArg, whenTrue, candidate);
}

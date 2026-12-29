import { includes } from "#modules/array/utils/includes.ts";
import { isError } from "#modules/error/guards/isError.ts";
import { get } from "#modules/object/utils/get.ts";

// eslint-disable-next-line engrenage/thrown-errors -- the block describes the errors tested and throws nothing
/**
 * Tells whether the candidate is an error, as `isError` tells, whose `code` is
 * one of the given strings, as Node and many libraries set it.
 *
 * @pure
 */
export function hasErrorCode<Code extends string>(
  candidate: unknown,
  ...codes: readonly Code[]
): candidate is Error & { code: Code } {
  return (
    isError(candidate) &&
    includes<readonly unknown[]>(codes, get(candidate, "code"))
  );
}

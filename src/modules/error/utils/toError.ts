import { isError } from "#modules/error/guards/isError.ts";
import { toStringOrTag } from "#modules/string/utils/toStringOrTag.ts";

/**
 * Returns the input when `isError` accepts it, otherwise a new `Error`
 * whose message is the input converted by `toStringOrTag` and whose
 * `cause` is the input.
 *
 * @throws {TypeError} When the input's conversion hook throws or
 * returns an object.
 * @pure
 */
export function toError(input: unknown): Error {
  return isError(input)
    ? input
    : new Error(toStringOrTag(input), { cause: input });
}

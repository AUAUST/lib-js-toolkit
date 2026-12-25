import { isError } from "#modules/error/guards/isError.ts";
import { toMessage } from "#modules/error/utils/toMessage.ts";

/**
 * Returns an error as is, and wraps any other input as the `cause` of a new one
 * with the message `toMessage` gives it.
 *
 * @pure
 */
export function toError(input: unknown): Error {
  return isError(input) ? input : new Error(toMessage(input), { cause: input });
}

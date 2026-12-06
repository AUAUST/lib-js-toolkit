import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isError } from "#modules/error/guards/isError.ts";

/**
 * @throws {AssertionError} unless the candidate is an error; narrows it in place.
 * @pure
 */
export function assertError(
  candidate: unknown,
  message?: string,
): asserts candidate is Error {
  if (!isError(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an error", candidate),
    );
  }
}

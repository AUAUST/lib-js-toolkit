import { AssertionError } from "#errors/AssertionError.ts";
import { isError } from "#modules/error/guards/isError.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";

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

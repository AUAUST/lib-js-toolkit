import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is null; narrows it in place.
 * @pure
 */
export function assertNull(
  candidate: unknown,
  message?: string,
): asserts candidate is null {
  if (candidate !== null) {
    throw new AssertionError(
      message ?? receivedMessage("Expected null", candidate),
    );
  }
}

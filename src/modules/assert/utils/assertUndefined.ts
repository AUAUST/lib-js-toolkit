import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is undefined; narrows it in place.
 * @pure
 */
export function assertUndefined(
  candidate: unknown,
  message?: string,
): asserts candidate is undefined {
  if (candidate !== undefined) {
    throw new AssertionError(
      message ?? receivedMessage("Expected undefined", candidate),
    );
  }
}

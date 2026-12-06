import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isBoolean } from "#modules/boolean/guards/isBoolean.ts";

/**
 * @throws {AssertionError} unless the candidate is a boolean; narrows it in place.
 * @pure
 */
export function assertBoolean(
  candidate: unknown,
  message?: string,
): asserts candidate is boolean {
  if (!isBoolean(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a boolean", candidate),
    );
  }
}

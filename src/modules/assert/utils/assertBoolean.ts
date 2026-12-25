import { AssertionError } from "#errors/AssertionError.ts";
import { isBoolean } from "#modules/boolean/guards/isBoolean.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";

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

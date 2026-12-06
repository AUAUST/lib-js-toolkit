import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isString } from "#modules/string/guards/isString.ts";

/**
 * @throws {AssertionError} unless the candidate is a string; narrows it in place.
 * @pure
 */
export function assertString(
  candidate: unknown,
  message?: string,
): asserts candidate is string {
  if (!isString(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a string", candidate),
    );
  }
}

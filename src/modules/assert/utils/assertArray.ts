import { AssertionError } from "#errors/AssertionError.ts";
import { isArray } from "#modules/array/guards/isArray.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is an array; narrows it in place.
 * @pure
 */
export function assertArray(
  candidate: unknown,
  message?: string,
): asserts candidate is any[] {
  if (!isArray(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an array", candidate),
    );
  }
}

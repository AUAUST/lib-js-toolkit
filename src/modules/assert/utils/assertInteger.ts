import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isInteger } from "#modules/number/guards/isInteger.ts";

/**
 * @throws {AssertionError} unless the candidate is an integer; narrows
 * it in place.
 * @pure
 */
export function assertInteger(
  candidate: unknown,
  message?: string,
): asserts candidate is number {
  if (!isInteger(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an integer", candidate),
    );
  }
}

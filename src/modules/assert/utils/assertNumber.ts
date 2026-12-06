import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";

/**
 * @throws {AssertionError} unless the candidate is a number; narrows it in place.
 * @pure
 */
export function assertNumber(
  candidate: unknown,
  message?: string,
): asserts candidate is number {
  if (!isNumber(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a number", candidate),
    );
  }
}

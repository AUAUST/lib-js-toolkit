import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isNaN } from "#modules/number/guards/isNaN.ts";

/**
 * @throws {AssertionError} unless the candidate is NaN; narrows it in place.
 * @pure
 */
export function assertNaN(
  candidate: unknown,
  message?: string,
): asserts candidate is number {
  if (!isNaN(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected NaN", candidate),
    );
  }
}

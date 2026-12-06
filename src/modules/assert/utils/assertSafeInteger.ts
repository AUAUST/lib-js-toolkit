import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isSafeInteger } from "#modules/number/guards/isSafeInteger.ts";

/**
 * @throws {AssertionError} unless the candidate is a safe integer;
 * narrows it in place.
 * @pure
 */
export function assertSafeInteger(
  candidate: unknown,
  message?: string,
): asserts candidate is number {
  if (!isSafeInteger(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a safe integer", candidate),
    );
  }
}

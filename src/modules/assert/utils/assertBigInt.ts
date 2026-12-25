import { AssertionError } from "#errors/AssertionError.ts";
import { isBigInt } from "#modules/guard/guards/isBigInt.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is a bigint; narrows it in place.
 * @pure
 */
export function assertBigInt(
  candidate: unknown,
  message?: string,
): asserts candidate is bigint {
  if (!isBigInt(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a bigint", candidate),
    );
  }
}

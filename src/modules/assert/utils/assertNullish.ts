import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is null or undefined;
 * narrows it in place.
 * @pure
 */
export function assertNullish(
  candidate: unknown,
  message?: string,
): asserts candidate is null | undefined {
  if (candidate != null) {
    throw new AssertionError(
      message ?? receivedMessage("Expected null or undefined", candidate),
    );
  }
}

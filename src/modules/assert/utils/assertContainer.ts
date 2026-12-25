import { AssertionError } from "#errors/AssertionError.ts";
import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is an object or a function;
 * narrows it in place.
 * @pure
 */
export function assertContainer(
  candidate: unknown,
  message?: string,
): asserts candidate is object {
  if (!isContainer(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an object or a function", candidate),
    );
  }
}

import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isIterable } from "#modules/iterable/guards/isIterable.ts";

/**
 * @throws {AssertionError} unless the candidate is iterable; narrows it in place.
 * @pure
 */
export function assertIterable(
  candidate: unknown,
  message?: string,
): asserts candidate is Iterable<unknown> {
  if (!isIterable(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an iterable", candidate),
    );
  }
}

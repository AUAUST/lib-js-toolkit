import { AssertionError } from "#errors/AssertionError.ts";
import { isArrayLike } from "#modules/array/guards/isArrayLike.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is an array-like value;
 * narrows it in place.
 * @pure
 */
export function assertArrayLike(
  candidate: unknown,
  message?: string,
): asserts candidate is ArrayLike<unknown> {
  if (!isArrayLike(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an array-like value", candidate),
    );
  }
}

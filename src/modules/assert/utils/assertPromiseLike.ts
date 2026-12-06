import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isPromiseLike } from "#modules/async/guards/isPromiseLike.ts";

/**
 * @throws {AssertionError} unless the candidate is a promise-like value;
 * narrows it in place.
 * @pure
 */
export function assertPromiseLike<Value>(
  candidate: Value | PromiseLike<Value>,
  message?: string,
): asserts candidate is PromiseLike<Value> {
  if (!isPromiseLike(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a promise-like value", candidate),
    );
  }
}

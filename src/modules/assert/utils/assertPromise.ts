import { AssertionError } from "#errors/AssertionError.ts";
import { isPromise } from "#modules/async/guards/isPromise.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is a promise; narrows it in place.
 * @pure
 */
export function assertPromise<Value>(
  candidate: Value | Promise<Value>,
  message?: string,
): asserts candidate is Promise<Value> {
  if (!isPromise(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a promise", candidate),
    );
  }
}

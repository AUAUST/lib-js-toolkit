import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";

/**
 * @throws {AssertionError} unless the candidate is a property key;
 * narrows it in place.
 * @pure
 */
export function assertPropertyKey(
  candidate: unknown,
  message?: string,
): asserts candidate is PropertyKey {
  if (!isPropertyKey(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a property key", candidate),
    );
  }
}

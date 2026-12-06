import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isObject } from "#modules/object/guards/isObject.ts";

/**
 * @throws {AssertionError} unless the candidate is an object; narrows it in place.
 * @pure
 */
export function assertObject(
  candidate: unknown,
  message?: string,
): asserts candidate is object {
  if (!isObject(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an object", candidate),
    );
  }
}

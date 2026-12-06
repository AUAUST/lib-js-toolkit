import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isEmptyString } from "#modules/string/guards/isEmptyString.ts";
import type { EmptyString } from "#types";

/**
 * @throws {AssertionError} unless the candidate is `""`; narrows it in place.
 * @pure
 */
export function assertEmptyString(
  candidate: unknown,
  message?: string,
): asserts candidate is EmptyString {
  if (!isEmptyString(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an empty string", candidate),
    );
  }
}

import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isBlankString } from "#modules/string/guards/isBlankString.ts";
import type { BlankString } from "#types";

/**
 * @throws {AssertionError} unless the candidate is a string whose `trim()` is
 * `""`; narrows it in place.
 * @pure
 */
export function assertBlankString(
  candidate: unknown,
  message?: string,
): asserts candidate is BlankString {
  if (!isBlankString(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a blank string", candidate),
    );
  }
}

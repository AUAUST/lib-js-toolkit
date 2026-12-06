import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isNonEmptyString } from "#modules/string/guards/isNonEmptyString.ts";
import type { NonEmptyString } from "#types";

/**
 * @throws {AssertionError} unless the candidate is a string other than `""`;
 * narrows it in place.
 * @pure
 */
export function assertNonEmptyString<Candidate>(
  candidate: Candidate,
  message?: string,
): asserts candidate is Candidate & NonEmptyString<Candidate & string> {
  if (!isNonEmptyString(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a non-empty string", candidate),
    );
  }
}

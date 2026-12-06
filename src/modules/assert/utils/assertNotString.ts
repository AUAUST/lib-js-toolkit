import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isNotString } from "#modules/string/guards/isNotString.ts";

/**
 * @throws {AssertionError} when the candidate is a string; removes it from the
 * candidate's type in place.
 * @pure
 */
export function assertNotString<Candidate>(
  candidate: Candidate,
  message?: string,
): asserts candidate is Exclude<Candidate, string> {
  if (!isNotString(candidate)) {
    throw new AssertionError(
      message ??
        receivedMessage("Expected a value that is not a string", candidate),
    );
  }
}

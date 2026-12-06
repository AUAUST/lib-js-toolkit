import { AssertionError } from "#errors/AssertionError.ts";
import { isNotArray } from "#modules/array/guards/isNotArray.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";

/**
 * @throws {AssertionError} when the candidate is an array; removes it from the
 * candidate's type in place.
 * @pure
 */
export function assertNotArray<Candidate>(
  candidate: Candidate,
  message?: string,
): asserts candidate is Exclude<Candidate, readonly unknown[]> {
  if (!isNotArray(candidate)) {
    throw new AssertionError(
      message ??
        receivedMessage("Expected a value that is not an array", candidate),
    );
  }
}

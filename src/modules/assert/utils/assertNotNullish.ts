import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";

/**
 * @throws {AssertionError} when the candidate is null or undefined; removes it
 * from the candidate's type in place.
 * @pure
 */
export function assertNotNullish<Candidate>(
  candidate: Candidate,
  message?: string,
): asserts candidate is NonNullable<Candidate> {
  if (candidate == null) {
    throw new AssertionError(
      message ??
        receivedMessage(
          "Expected a value that is not null or undefined",
          candidate,
        ),
    );
  }
}

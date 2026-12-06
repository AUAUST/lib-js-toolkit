import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isNotNumber } from "#modules/number/guards/isNotNumber.ts";

/**
 * @throws {AssertionError} when the candidate is a number; removes it from the
 * candidate's type in place.
 * @pure
 */
export function assertNotNumber<Candidate>(
  candidate: Candidate,
  message?: string,
): asserts candidate is Exclude<Candidate, number> {
  if (!isNotNumber(candidate)) {
    throw new AssertionError(
      message ??
        receivedMessage("Expected a value that is not a number", candidate),
    );
  }
}

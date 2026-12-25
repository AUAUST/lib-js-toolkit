import { AssertionError } from "#errors/AssertionError.ts";
import { isNotBigInt } from "#modules/guard/guards/isNotBigInt.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";

/**
 * @throws {AssertionError} when the candidate is a bigint; removes it from the
 * candidate's type in place.
 * @pure
 */
export function assertNotBigInt<Candidate>(
  candidate: Candidate,
  message?: string,
): asserts candidate is Exclude<Candidate, bigint> {
  if (!isNotBigInt(candidate)) {
    throw new AssertionError(
      message ??
        receivedMessage("Expected a value that is not a bigint", candidate),
    );
  }
}

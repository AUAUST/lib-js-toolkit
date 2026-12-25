import { AssertionError } from "#errors/AssertionError.ts";
import { isNotFunction } from "#modules/function/guards/isNotFunction.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";
import type { UnknownFn } from "#types";

/**
 * @throws {AssertionError} when the candidate is a function; removes it from the
 * candidate's type in place.
 * @pure
 */
export function assertNotFunction<Candidate>(
  candidate: Candidate,
  message?: string,
): asserts candidate is Exclude<Candidate, UnknownFn> {
  if (!isNotFunction(candidate)) {
    throw new AssertionError(
      message ??
        receivedMessage("Expected a value that is not a function", candidate),
    );
  }
}

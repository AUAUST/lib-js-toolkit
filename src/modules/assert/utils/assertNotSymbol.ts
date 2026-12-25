import { AssertionError } from "#errors/AssertionError.ts";
import { isNotSymbol } from "#modules/guard/guards/isNotSymbol.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";

/**
 * @throws {AssertionError} when the candidate is a symbol; removes it from the
 * candidate's type in place.
 * @pure
 */
export function assertNotSymbol<Candidate>(
  candidate: Candidate,
  message?: string,
): asserts candidate is Exclude<Candidate, symbol> {
  if (!isNotSymbol(candidate)) {
    throw new AssertionError(
      message ??
        receivedMessage("Expected a value that is not a symbol", candidate),
    );
  }
}

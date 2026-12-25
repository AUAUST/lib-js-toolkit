import { AssertionError } from "#errors/AssertionError.ts";
import { isSymbol } from "#modules/guard/guards/isSymbol.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is a symbol; narrows it in place.
 * @pure
 */
export function assertSymbol(
  candidate: unknown,
  message?: string,
): asserts candidate is symbol {
  if (!isSymbol(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a symbol", candidate),
    );
  }
}

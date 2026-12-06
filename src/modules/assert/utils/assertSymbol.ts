import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isSymbol } from "#modules/guard/guards/isSymbol.ts";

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

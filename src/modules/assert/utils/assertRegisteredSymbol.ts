import { AssertionError } from "#errors/AssertionError.ts";
import { isRegisteredSymbol } from "#modules/guard/guards/isRegisteredSymbol.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is a registered symbol;
 * narrows it in place.
 * @pure
 */
export function assertRegisteredSymbol(
  candidate: unknown,
  message?: string,
): asserts candidate is symbol {
  if (!isRegisteredSymbol(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a registered symbol", candidate),
    );
  }
}

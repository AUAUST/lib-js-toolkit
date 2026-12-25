import { AssertionError } from "#errors/AssertionError.ts";
import { isConstructible } from "#modules/function/guards/isConstructible.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";
import type { Constructor } from "#types";

/**
 * @throws {AssertionError} unless the candidate is a constructor; narrows
 * it in place.
 * @pure
 */
export function assertConstructible(
  candidate: unknown,
  message?: string,
): asserts candidate is Constructor {
  if (!isConstructible(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a constructor", candidate),
    );
  }
}

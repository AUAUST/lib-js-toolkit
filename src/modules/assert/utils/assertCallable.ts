import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isCallable } from "#modules/function/guards/isCallable.ts";
import type { Callee } from "#types";

/**
 * @throws {AssertionError} unless the candidate is a callable; narrows
 * it in place.
 * @pure
 */
export function assertCallable(
  candidate: unknown,
  message?: string,
): asserts candidate is Callee {
  if (!isCallable(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a callable", candidate),
    );
  }
}

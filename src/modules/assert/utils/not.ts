import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import type { Falsy } from "#types";

/**
 * @throws {AssertionError} when the condition is truthy.
 * @pure
 */
export function not(
  condition: unknown,
  message?: string,
): asserts condition is Falsy {
  if (condition) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a falsy value", condition),
    );
  }
}

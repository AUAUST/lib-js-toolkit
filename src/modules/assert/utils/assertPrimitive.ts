import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isPrimitive } from "#modules/guard/guards/isPrimitive.ts";
import type { Primitive } from "#types";

/**
 * @throws {AssertionError} unless the candidate is a primitive; narrows
 * it in place.
 * @pure
 */
export function assertPrimitive(
  candidate: unknown,
  message?: string,
): asserts candidate is Primitive {
  if (!isPrimitive(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a primitive", candidate),
    );
  }
}

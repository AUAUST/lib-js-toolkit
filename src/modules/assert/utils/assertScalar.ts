import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isScalar } from "#modules/guard/guards/isScalar.ts";
import type { TypeNames } from "#types";

/**
 * @throws {AssertionError} unless the candidate is a scalar; narrows it in place.
 * @pure
 */
export function assertScalar(
  candidate: unknown,
  message?: string,
): asserts candidate is TypeNames["scalar"] {
  if (!isScalar(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a scalar", candidate),
    );
  }
}

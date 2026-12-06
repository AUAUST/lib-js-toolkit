import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isFinite } from "#modules/number/guards/isFinite.ts";

/**
 * @throws {AssertionError} unless the candidate is a finite number;
 * narrows it in place.
 * @pure
 */
export function assertFinite(
  candidate: unknown,
  message?: string,
): asserts candidate is number {
  if (!isFinite(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a finite number", candidate),
    );
  }
}

import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isNumeric } from "#modules/guard/guards/isNumeric.ts";
import type { TypeNames } from "#types";

/**
 * @throws {AssertionError} unless the candidate is a number or bigint;
 * narrows it in place.
 * @pure
 */
export function assertNumeric(
  candidate: unknown,
  message?: string,
): asserts candidate is TypeNames["numeric"] {
  if (!isNumeric(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a number or bigint", candidate),
    );
  }
}

import { AssertionError } from "#errors/AssertionError.ts";
import { isFunction } from "#modules/function/guards/isFunction.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";
import type { UnknownFn } from "#types";

/**
 * @throws {AssertionError} unless the candidate is a function; narrows
 * it in place.
 * @pure
 */
export function assertFunction(
  candidate: unknown,
  message?: string,
): asserts candidate is UnknownFn {
  if (!isFunction(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a function", candidate),
    );
  }
}

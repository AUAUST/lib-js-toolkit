import { AssertionError } from "#errors/AssertionError.ts";
import { isAsyncFunction } from "#modules/function/guards/isAsyncFunction.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";
import type { AsyncFn } from "#types";

/**
 * @throws {AssertionError} unless the candidate is an async function;
 * narrows it in place.
 * @pure
 */
export function assertAsyncFunction(
  candidate: unknown,
  message?: string,
): asserts candidate is AsyncFn {
  if (!isAsyncFunction(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an async function", candidate),
    );
  }
}

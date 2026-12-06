import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isAsyncFunction } from "#modules/function/guards/isAsyncFunction.ts";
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

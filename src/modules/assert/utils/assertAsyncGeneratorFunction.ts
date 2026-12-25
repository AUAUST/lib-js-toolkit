import { AssertionError } from "#errors/AssertionError.ts";
import { isAsyncGeneratorFunction } from "#modules/function/guards/isAsyncGeneratorFunction.ts";
import { receivedMessage } from "#modules/internal/utils/receivedMessage.ts";
import type { Fn } from "#types";

/**
 * @throws {AssertionError} unless the candidate is an async generator function;
 * narrows it in place.
 * @pure
 */
export function assertAsyncGeneratorFunction(
  candidate: unknown,
  message?: string,
): asserts candidate is Fn<AsyncGenerator> {
  if (!isAsyncGeneratorFunction(candidate)) {
    throw new AssertionError(
      message ??
        receivedMessage("Expected an async generator function", candidate),
    );
  }
}

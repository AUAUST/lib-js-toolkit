import { AssertionError } from "#errors/AssertionError.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import { isGeneratorFunction } from "#modules/function/guards/isGeneratorFunction.ts";
import type { Fn } from "#types";

/**
 * @throws {AssertionError} unless the candidate is a generator function;
 * narrows it in place.
 * @pure
 */
export function assertGeneratorFunction(
  candidate: unknown,
  message?: string,
): asserts candidate is Fn<Generator> {
  if (!isGeneratorFunction(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected a generator function", candidate),
    );
  }
}

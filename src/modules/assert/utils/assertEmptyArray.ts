import { AssertionError } from "#errors/AssertionError.ts";
import { isEmptyArray } from "#modules/array/guards/isEmptyArray.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";

/**
 * @throws {AssertionError} unless the candidate is an array of length `0`;
 * narrows it in place.
 * @pure
 */
export function assertEmptyArray(
  candidate: unknown[],
  message?: string,
): asserts candidate is [];
export function assertEmptyArray(
  candidate: unknown,
  message?: string,
): asserts candidate is readonly [];
export function assertEmptyArray(candidate: unknown, message?: string): void {
  if (!isEmptyArray(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an empty array", candidate),
    );
  }
}

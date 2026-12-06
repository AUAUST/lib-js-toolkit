import { AssertionError } from "#errors/AssertionError.ts";
import { isArray } from "#modules/array/guards/isArray.ts";
import { receivedMessage } from "#modules/assert/internals/receivedMessage.ts";
import type { ArrayMember } from "#modules/array/types";

/**
 * @throws {AssertionError} unless the candidate is an array; narrows it in
 * place to its array members, keeping their item types and readonly-ness, and
 * `unknown` to `any[]`.
 * @pure
 */
export function assertArray<Candidate>(
  candidate: Candidate,
  message?: string,
): asserts candidate is ArrayMember<Candidate>;
export function assertArray(candidate: unknown, message?: string): void {
  if (!isArray(candidate)) {
    throw new AssertionError(
      message ?? receivedMessage("Expected an array", candidate),
    );
  }
}

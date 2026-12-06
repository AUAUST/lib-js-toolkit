import { UnreachableError } from "#errors/UnreachableError.ts";

/**
 * Throws `UnreachableError` with `message`, or its default message when omitted,
 * at a code path the types cannot rule out.
 *
 * @throws {UnreachableError} on every call.
 * @pure
 * @root
 */
export function unreachable(message?: string): never {
  throw new UnreachableError(message);
}

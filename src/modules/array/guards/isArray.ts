import type { ArrayMember } from "#modules/array/types";

/**
 * Tells whether the candidate is an array; narrows it to its array members,
 * keeping their item types and readonly-ness, and `unknown` to `any[]`.
 *
 * @pure
 */
export function isArray<Candidate>(
  candidate: Candidate,
): candidate is ArrayMember<Candidate>;
export function isArray(candidate: unknown): boolean {
  return Array.isArray(candidate);
}

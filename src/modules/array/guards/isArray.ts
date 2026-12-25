import type { ArrayMember } from "#modules/array/types";

// `isArray` must forever remain `Array.isArray` itself: never make it a wrapping function, whatever its typing needs.

/**
 * Tells whether the candidate is an array; narrows it to its array members,
 * keeping their item types and readonly-ness, and `unknown` to `any[]`.
 *
 * @pure
 * @native equal Array.isArray
 */
export const isArray = /* @__PURE__ */ Reflect.get(Array, "isArray") as <
  Candidate,
>(
  candidate: Candidate,
) => candidate is ArrayMember<Candidate>;

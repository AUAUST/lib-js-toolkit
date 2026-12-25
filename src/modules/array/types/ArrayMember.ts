import type { IsAny } from "#types";

/**
 * The part of `Candidate` `isArray` narrows to: its array members, readonly kept,
 * and `any[]` for members an array satisfies undeclared, such as `unknown`.
 */
export type ArrayMember<Candidate> = IsAny<
  Candidate,
  Extract<any[], Candidate>,
  Candidate extends readonly unknown[] ? Candidate : Extract<any[], Candidate>
>;

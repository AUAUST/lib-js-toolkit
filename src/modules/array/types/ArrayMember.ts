import type { IfAny } from "#types";

/**
 * The part of `Candidate` `isArray` narrows to: its array members, readonly kept,
 * and `any[]` for members an array satisfies undeclared, such as `unknown`.
 */
export type ArrayMember<Candidate> = IfAny<
  Candidate,
  Extract<any[], Candidate>,
  Candidate extends readonly unknown[] ? Candidate : Extract<any[], Candidate>
>;

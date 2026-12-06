import { isArray } from "#modules/array/guards/isArray.ts";
import { identity } from "#modules/general/utils/identity.ts";
import { when } from "#modules/when/utils/when.ts";
import type { ArrayMember } from "#modules/array/types";
import type {
  WhenBranch,
  WhenRejected,
} from "#modules/when/utils/createWhen.ts";
import type { IfNever } from "#types";

type WhenArrayGuarded<Candidate> = IfNever<ArrayMember<Candidate>, any[]>;

/**
 * Resolves `whenTrue` when `isArray` accepts the candidate, otherwise `whenFalse`.
 * The true branch receives the candidate's array members, as `isArray` narrows
 * them, or `any[]` when no member may hold an array.
 *
 * @pure
 */
export function whenArray<Candidate, IfFalse = undefined, This = any>(
  this: This,
  candidate: Candidate,
  whenTrue?: undefined,
  whenFalse?: WhenBranch<
    IfFalse,
    WhenRejected<Candidate, readonly unknown[]>,
    This
  >,
): WhenArrayGuarded<Candidate> | IfFalse;
export function whenArray<Candidate, IfTrue, IfFalse = undefined, This = any>(
  this: This,
  candidate: Candidate,
  whenTrue: WhenBranch<IfTrue, WhenArrayGuarded<Candidate>, This>,
  whenFalse?: WhenBranch<
    IfFalse,
    WhenRejected<Candidate, readonly unknown[]>,
    This
  >,
): IfTrue | IfFalse;
export function whenArray(
  this: unknown,
  candidate: unknown,
  whenTrue?: unknown,
  whenFalse?: unknown,
): unknown {
  return when.call(this, isArray, whenTrue ?? identity, whenFalse, candidate);
}

import { identity } from "#modules/general/utils/identity.ts";
import { isNonEmptyString } from "#modules/string/guards/isNonEmptyString.ts";
import { when } from "#modules/when/utils/when.ts";
import type {
  WhenBranch,
  WhenGuarded,
  WhenRejected,
} from "#modules/when/utils/createWhen.ts";
import type { NonEmptyString } from "#types";

/**
 * Resolves `whenTrue` when `isNonEmptyString` accepts the candidate,
 * otherwise `whenFalse`.
 *
 * @pure
 */
export function whenNonEmptyString<Candidate, IfFalse = undefined, This = any>(
  this: This,
  candidate: Candidate,
  whenTrue?: undefined,
  whenFalse?: WhenBranch<
    IfFalse,
    WhenRejected<Candidate, NonEmptyString<Candidate & string>>,
    This
  >,
): WhenGuarded<Candidate, NonEmptyString<Candidate & string>> | IfFalse;
export function whenNonEmptyString<
  Candidate,
  IfTrue,
  IfFalse = undefined,
  This = any,
>(
  this: This,
  candidate: Candidate,
  whenTrue: WhenBranch<
    IfTrue,
    WhenGuarded<Candidate, NonEmptyString<Candidate & string>>,
    This
  >,
  whenFalse?: WhenBranch<
    IfFalse,
    WhenRejected<Candidate, NonEmptyString<Candidate & string>>,
    This
  >,
): IfTrue | IfFalse;
export function whenNonEmptyString(
  this: unknown,
  candidate: unknown,
  whenTrue?: unknown,
  whenFalse?: unknown,
): unknown {
  return when.call(
    this,
    isNonEmptyString,
    whenTrue ?? identity,
    whenFalse,
    candidate,
  );
}

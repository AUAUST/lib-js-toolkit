import { resolveBranch } from "#modules/when/internals/resolveBranch.ts";
import type {
  WhenBranch,
  WhenGuarded,
  WhenRejected,
} from "#modules/when/utils/createWhen.ts";

/**
 * A conditional built by `createWhenNot`, forwarding its `this` to the guard
 * and to both branches.
 */
export interface NegatedConditional<Guarded> {
  <Candidate, IfFalse = undefined, This = any>(
    this: This,
    candidate: Candidate,
    whenTrue?: undefined,
    whenFalse?: WhenBranch<IfFalse, WhenGuarded<Candidate, Guarded>, This>,
  ): WhenRejected<Candidate, Guarded> | IfFalse;
  <Candidate, IfTrue, IfFalse = undefined, This = any>(
    this: This,
    candidate: Candidate,
    whenTrue: WhenBranch<IfTrue, WhenRejected<Candidate, Guarded>, This>,
    whenFalse?: WhenBranch<IfFalse, WhenGuarded<Candidate, Guarded>, This>,
  ): IfTrue | IfFalse;
}

/**
 * Builds the opposite of `createWhen`'s conditional: it resolves `whenTrue`
 * with the candidate when `guard` rejects it, otherwise `whenFalse`, with
 * the same defaults.
 *
 * @pure
 */
export function createWhenNot<Guarded>(
  guard: (candidate: any) => candidate is Guarded,
): NegatedConditional<Guarded> {
  return function conditional(
    this: unknown,
    candidate: unknown,
    whenTrue?: unknown,
    whenFalse?: unknown,
  ): unknown {
    return resolveBranch(
      this,
      !guard.call(this, candidate),
      candidate,
      whenTrue,
      whenFalse,
    );
  };
}

import { resolvePipeEntries } from "#modules/general/internals/resolvePipeEntries.ts";
import { shouldRunStep } from "#modules/general/internals/shouldRunStep.ts";
import { toPipelineError } from "#modules/general/internals/toPipelineError.ts";
import type { Callee } from "#types";

/**
 * A step of `pipe`, given the previous step's result.
 */
export type TransformFn<This, In, Out> = Callee<Out, [value: In], This>;

/**
 * Whether a step runs: a boolean, or a predicate over the value the step
 * would receive.
 *
 * @throws {PipelineError} from the pipeline, when the predicate throws.
 */
export type PipeCondition<This, In> =
  | boolean
  | Callee<boolean, [value: In], This>;

/**
 * A step of `pipe`, alone or after the condition for it to run.
 */
export type PipeEntry<This, In, Out> =
  | TransformFn<This, In, Out>
  | [when: PipeCondition<This, In>, then: TransformFn<This, In, Out>];

/**
 * Composes steps from left to right into a function forwarding its receiver to
 * each. A step whose condition fails is skipped.
 *
 * @throws {PipelineError} from the returned function, when a step or its
 * condition throws.
 * @pure
 */
export function pipe(): <T>(this: unknown, value: T) => T;
export function pipe<This, A, B>(
  fn: PipeEntry<This, A, B>,
): (this: This, value: A) => B;
export function pipe<This, A, B, C>(
  fn1: PipeEntry<This, A, B>,
  fn2: PipeEntry<This, B, C>,
): (this: This, value: A) => C;
export function pipe<This, A, B, C, D>(
  fn1: PipeEntry<This, A, B>,
  fn2: PipeEntry<This, B, C>,
  fn3: PipeEntry<This, C, D>,
): (this: This, value: A) => D;
export function pipe<This, A, B, C, D, E>(
  fn1: PipeEntry<This, A, B>,
  fn2: PipeEntry<This, B, C>,
  fn3: PipeEntry<This, C, D>,
  fn4: PipeEntry<This, D, E>,
): (this: This, value: A) => E;
export function pipe<This, A, B, C, D, E, F>(
  fn1: PipeEntry<This, A, B>,
  fn2: PipeEntry<This, B, C>,
  fn3: PipeEntry<This, C, D>,
  fn4: PipeEntry<This, D, E>,
  fn5: PipeEntry<This, E, F>,
): (this: This, value: A) => F;
export function pipe<This, A, B, C, D, E, F, G>(
  fn1: PipeEntry<This, A, B>,
  fn2: PipeEntry<This, B, C>,
  fn3: PipeEntry<This, C, D>,
  fn4: PipeEntry<This, D, E>,
  fn5: PipeEntry<This, E, F>,
  fn6: PipeEntry<This, F, G>,
): (this: This, value: A) => G;
export function pipe<This, A, B, C, D, E, F, G, H>(
  fn1: PipeEntry<This, A, B>,
  fn2: PipeEntry<This, B, C>,
  fn3: PipeEntry<This, C, D>,
  fn4: PipeEntry<This, D, E>,
  fn5: PipeEntry<This, E, F>,
  fn6: PipeEntry<This, F, G>,
  fn7: PipeEntry<This, G, H>,
): (this: This, value: A) => H;
export function pipe<This, A, B, C, D, E, F, G, H, I>(
  fn1: PipeEntry<This, A, B>,
  fn2: PipeEntry<This, B, C>,
  fn3: PipeEntry<This, C, D>,
  fn4: PipeEntry<This, D, E>,
  fn5: PipeEntry<This, E, F>,
  fn6: PipeEntry<This, F, G>,
  fn7: PipeEntry<This, G, H>,
  fn8: PipeEntry<This, H, I>,
): (this: This, value: A) => I;
export function pipe<This>(
  ...fns: PipeEntry<This, any, any>[]
): (this: This, value: any) => any;
export function pipe(this: any, ...callbacks: PipeEntry<any, any, any>[]) {
  const steps = resolvePipeEntries(callbacks);

  return function pipe(this: any, initialValue: unknown) {
    let carry = initialValue;

    for (const step of steps) {
      if (!shouldRunStep(step, this, carry)) {
        continue;
      }

      try {
        carry = Reflect.apply(step.callback.run, this, [carry]);
      } catch (error) {
        throw toPipelineError(step, step.callback, this, carry, error);
      }
    }

    return carry;
  };
}

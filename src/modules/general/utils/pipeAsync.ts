import { resolvePipeEntries } from "#modules/general/internals/resolvePipeEntries.ts";
import { shouldRunStep } from "#modules/general/internals/shouldRunStep.ts";
import { toPipelineError } from "#modules/general/internals/toPipelineError.ts";
import type { PipeCondition } from "#modules/general/utils/pipe.ts";
import type { MaybeAsyncCallee } from "#types";

/**
 * A step of `pipeAsync`, given the previous step's awaited result.
 */
export type AsyncTransformFn<This, In, Out> = MaybeAsyncCallee<
  Out,
  [value: In],
  This
>;

/**
 * A step of `pipeAsync`, alone or after the condition for it to run, which
 * must be synchronous.
 */
export type AsyncPipeEntry<This, In, Out> =
  | AsyncTransformFn<This, In, Out>
  | [when: PipeCondition<This, In>, then: AsyncTransformFn<This, In, Out>];

/**
 * Like `pipe`, awaiting each step before the next.
 *
 * @throws {PipelineError} through the returned function's promise, when a step
 * throws or rejects, or its condition throws.
 * @pure
 */
export function pipeAsync(): <T>(this: unknown, value: T) => Promise<T>;
export function pipeAsync<This, A, B>(
  fn: AsyncPipeEntry<This, A, B>,
): (this: This, value: A) => Promise<B>;
export function pipeAsync<This, A, B, C>(
  fn1: AsyncPipeEntry<This, A, B>,
  fn2: AsyncPipeEntry<This, B, C>,
): (this: This, value: A) => Promise<C>;
export function pipeAsync<This, A, B, C, D>(
  fn1: AsyncPipeEntry<This, A, B>,
  fn2: AsyncPipeEntry<This, B, C>,
  fn3: AsyncPipeEntry<This, C, D>,
): (this: This, value: A) => Promise<D>;
export function pipeAsync<This, A, B, C, D, E>(
  fn1: AsyncPipeEntry<This, A, B>,
  fn2: AsyncPipeEntry<This, B, C>,
  fn3: AsyncPipeEntry<This, C, D>,
  fn4: AsyncPipeEntry<This, D, E>,
): (this: This, value: A) => Promise<E>;
export function pipeAsync<This, A, B, C, D, E, F>(
  fn1: AsyncPipeEntry<This, A, B>,
  fn2: AsyncPipeEntry<This, B, C>,
  fn3: AsyncPipeEntry<This, C, D>,
  fn4: AsyncPipeEntry<This, D, E>,
  fn5: AsyncPipeEntry<This, E, F>,
): (this: This, value: A) => Promise<F>;
export function pipeAsync<This, A, B, C, D, E, F, G>(
  fn1: AsyncPipeEntry<This, A, B>,
  fn2: AsyncPipeEntry<This, B, C>,
  fn3: AsyncPipeEntry<This, C, D>,
  fn4: AsyncPipeEntry<This, D, E>,
  fn5: AsyncPipeEntry<This, E, F>,
  fn6: AsyncPipeEntry<This, F, G>,
): (this: This, value: A) => Promise<G>;
export function pipeAsync<This, A, B, C, D, E, F, G, H>(
  fn1: AsyncPipeEntry<This, A, B>,
  fn2: AsyncPipeEntry<This, B, C>,
  fn3: AsyncPipeEntry<This, C, D>,
  fn4: AsyncPipeEntry<This, D, E>,
  fn5: AsyncPipeEntry<This, E, F>,
  fn6: AsyncPipeEntry<This, F, G>,
  fn7: AsyncPipeEntry<This, G, H>,
): (this: This, value: A) => Promise<H>;
export function pipeAsync<This, A, B, C, D, E, F, G, H, I>(
  fn1: AsyncPipeEntry<This, A, B>,
  fn2: AsyncPipeEntry<This, B, C>,
  fn3: AsyncPipeEntry<This, C, D>,
  fn4: AsyncPipeEntry<This, D, E>,
  fn5: AsyncPipeEntry<This, E, F>,
  fn6: AsyncPipeEntry<This, F, G>,
  fn7: AsyncPipeEntry<This, G, H>,
  fn8: AsyncPipeEntry<This, H, I>,
): (this: This, value: A) => Promise<I>;
export function pipeAsync<This>(
  ...fns: AsyncPipeEntry<This, any, any>[]
): (this: This, value: any) => Promise<any>;
export function pipeAsync(
  this: any,
  ...callbacks: AsyncPipeEntry<any, any, any>[]
) {
  const steps = resolvePipeEntries(callbacks);

  return async function pipeAsync(this: any, initialValue: unknown) {
    let carry = initialValue;

    for (const step of steps) {
      if (!shouldRunStep(step, this, carry)) {
        continue;
      }

      try {
        carry = await Reflect.apply(step.callback.run, this, [carry]);
      } catch (error) {
        throw toPipelineError(step, step.callback, this, carry, error);
      }
    }

    return carry;
  };
}

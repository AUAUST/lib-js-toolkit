import { compose } from "#modules/composer/utils/compose.ts";
import { methods } from "#modules/composer/utils/methods.ts";

/**
 * Settles a promise with a value, or makes it follow another promise.
 */
export type PromiseResolver<Result = unknown> = (
  value: Result | PromiseLike<Result>,
) => void;

/**
 * Rejects a promise with a reason.
 */
export type PromiseRejecter = (reason?: any) => void;

/**
 * A promise carrying the functions that settle it; only the first call to
 * either has an effect.
 */
export interface DeferPromise<Result = unknown> extends Promise<Result> {
  resolve: PromiseResolver<Result>;
  reject: PromiseRejecter;
}

// @debt `confined` only because engrenage charges a `confined` callee writing a value this helper created; decision 3 of #337 makes it `pure`.
/**
 * Creates a pending promise settled from outside through its own `resolve` and
 * `reject`, both usable detached.
 *
 * @confined
 */
export function defer<Result>(): DeferPromise<Result> {
  let resolve!: PromiseResolver<Result>;
  let reject!: PromiseRejecter;

  const promise = new Promise<Result>((resolver, rejecter) => {
    resolve = resolver;
    reject = rejecter;
  });

  return compose(
    promise,
    methods({
      resolve,
      reject,
    }),
  );
}

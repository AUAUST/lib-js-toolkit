import { compose } from "#modules/composer/utils/compose.ts";
import { methods } from "#modules/composer/utils/methods.ts";

export type PromiseResolver<Result = unknown> = (
  value: Result | PromiseLike<Result>,
) => void;

export type PromiseRejecter = (reason?: any) => void;

export interface DeferPromise<Result = unknown> extends Promise<Result> {
  resolve: PromiseResolver<Result>;
  reject: PromiseRejecter;
}

// @debt `confined` only because engrenage charges a `confined` callee writing a value this helper created; decision 3 of #337 makes it `pure`.
/** @confined */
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

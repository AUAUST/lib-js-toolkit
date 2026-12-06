import { isAsyncGeneratorFunction } from "#modules/function/guards/isAsyncGeneratorFunction.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isAsyncGeneratorFunction` accepts the candidate,
 * otherwise `whenFalse`.
 *
 * @pure
 */
export const whenAsyncGeneratorFunction = /* @__PURE__ */ createWhen(
  isAsyncGeneratorFunction,
);

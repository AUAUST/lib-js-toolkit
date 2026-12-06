import { isGeneratorFunction } from "#modules/function/guards/isGeneratorFunction.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isGeneratorFunction` accepts the candidate,
 * otherwise `whenFalse`.
 *
 * @pure
 */
export const whenGeneratorFunction = /* @__PURE__ */ createWhen(
  isGeneratorFunction,
);

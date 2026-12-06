import { isAsyncFunction } from "#modules/function/guards/isAsyncFunction.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isAsyncFunction` accepts the candidate,
 * otherwise `whenFalse`.
 *
 * @pure
 */
export const whenAsyncFunction = /* @__PURE__ */ createWhen(isAsyncFunction);

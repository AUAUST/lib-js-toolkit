import { isFunction } from "#modules/function/guards/isFunction.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isFunction` accepts the candidate, otherwise
 * `whenFalse`.
 */
export const whenFunction = /* @__PURE__ */ createWhen(isFunction);

import { isCallable } from "#modules/function/guards/isCallable.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isCallable` accepts the candidate, otherwise
 * `whenFalse`.
 */
export const whenCallable = /* @__PURE__ */ createWhen(isCallable);

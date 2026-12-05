import { isArrayLike } from "#modules/array/guards/isArrayLike.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isArrayLike` accepts the candidate, otherwise
 * `whenFalse`.
 */
export const whenArrayLike = /* @__PURE__ */ createWhen(isArrayLike);

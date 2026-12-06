import { isArray } from "#modules/array/guards/isArray.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isArray` accepts the candidate, otherwise `whenFalse`.
 *
 * @pure
 */
export const whenArray = /* @__PURE__ */ createWhen(isArray);

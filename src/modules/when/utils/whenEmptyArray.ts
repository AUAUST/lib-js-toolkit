import { isEmptyArray } from "#modules/array/guards/isEmptyArray.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isEmptyArray` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenEmptyArray = /* @__PURE__ */ createWhen(isEmptyArray);

import { isUndefined } from "#modules/guard/guards/isUndefined.ts";
import { createWhenNot } from "#modules/when/utils/createWhenNot.ts";

/**
 * Resolves `whenTrue` when `isUndefined` rejects the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenNotUndefined = /* @__PURE__ */ createWhenNot(isUndefined);

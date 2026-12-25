import { isNullish } from "#modules/guard/guards/isNullish.ts";
import { createWhenNot } from "#modules/when/utils/createWhenNot.ts";

/**
 * Resolves `whenTrue` when `isNullish` rejects the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenNotNullish = /* @__PURE__ */ createWhenNot(isNullish);

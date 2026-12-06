import { isNullish } from "#modules/guard/guards/isNullish.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isNullish` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenNullish = /* @__PURE__ */ createWhen(isNullish);

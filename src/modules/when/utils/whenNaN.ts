import { isNaN } from "#modules/number/guards/isNaN.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isNaN` accepts the candidate, otherwise `whenFalse`.
 *
 * @pure
 */
export const whenNaN = /* @__PURE__ */ createWhen(isNaN);

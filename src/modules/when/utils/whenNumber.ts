import { isNumber } from "#modules/number/guards/isNumber.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isNumber` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenNumber = /* @__PURE__ */ createWhen(isNumber);

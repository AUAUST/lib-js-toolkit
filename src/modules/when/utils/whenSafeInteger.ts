import { isSafeInteger } from "#modules/number/guards/isSafeInteger.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isSafeInteger` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenSafeInteger = /* @__PURE__ */ createWhen(isSafeInteger);

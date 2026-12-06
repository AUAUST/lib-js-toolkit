import { isInteger } from "#modules/number/guards/isInteger.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isInteger` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenInteger = /* @__PURE__ */ createWhen(isInteger);

import { isBigInt } from "#modules/guard/guards/isBigInt.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isBigInt` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenBigInt = /* @__PURE__ */ createWhen(isBigInt);

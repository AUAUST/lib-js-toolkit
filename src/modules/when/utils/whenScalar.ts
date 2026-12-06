import { isScalar } from "#modules/guard/guards/isScalar.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isScalar` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenScalar = /* @__PURE__ */ createWhen(isScalar);

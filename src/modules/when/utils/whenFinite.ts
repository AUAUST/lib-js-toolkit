import { isFinite } from "#modules/number/guards/isFinite.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isFinite` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenFinite = /* @__PURE__ */ createWhen(isFinite);

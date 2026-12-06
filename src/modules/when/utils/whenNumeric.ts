import { isNumeric } from "#modules/guard/guards/isNumeric.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isNumeric` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenNumeric = /* @__PURE__ */ createWhen(isNumeric);

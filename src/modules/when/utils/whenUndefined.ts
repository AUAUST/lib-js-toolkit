import { isUndefined } from "#modules/guard/guards/isUndefined.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isUndefined` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenUndefined = /* @__PURE__ */ createWhen(isUndefined);

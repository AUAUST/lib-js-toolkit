import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isPropertyKey` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenPropertyKey = /* @__PURE__ */ createWhen(isPropertyKey);

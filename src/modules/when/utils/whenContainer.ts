import { isContainer } from "#modules/guard/guards/isContainer.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isContainer` accepts the candidate, otherwise
 * `whenFalse`.
 */
export const whenContainer = /* @__PURE__ */ createWhen(isContainer);

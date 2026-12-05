import { isPropertyComposer } from "#modules/composer/guards/isPropertyComposer.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isPropertyComposer` accepts the candidate,
 * otherwise `whenFalse`.
 */
export const whenPropertyComposer = /* @__PURE__ */ createWhen(
  isPropertyComposer,
);

import { isConstructible } from "#modules/function/guards/isConstructible.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isConstructible` accepts the candidate,
 * otherwise `whenFalse`.
 *
 * @pure
 */
export const whenConstructible = /* @__PURE__ */ createWhen(isConstructible);

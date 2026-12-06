import { isError } from "#modules/error/guards/isError.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when the candidate is a native error from any realm,
 * otherwise `whenFalse`.
 *
 * @pure
 */
export const whenError = /* @__PURE__ */ createWhen(isError);

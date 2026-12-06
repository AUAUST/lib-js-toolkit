import { isEmptyString } from "#modules/string/guards/isEmptyString.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isEmptyString` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenEmptyString = /* @__PURE__ */ createWhen(isEmptyString);

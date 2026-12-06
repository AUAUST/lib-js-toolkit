import { isString } from "#modules/string/guards/isString.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isString` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenString = /* @__PURE__ */ createWhen(isString);

import { isBlankString } from "#modules/string/guards/isBlankString.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isBlankString` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenBlankString = /* @__PURE__ */ createWhen(isBlankString);

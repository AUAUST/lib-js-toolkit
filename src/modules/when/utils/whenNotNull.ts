import { isNull } from "#modules/guard/guards/isNull.ts";
import { createWhenNot } from "#modules/when/utils/createWhenNot.ts";

/**
 * Resolves `whenTrue` when `isNull` rejects the candidate, otherwise `whenFalse`.
 *
 * @pure
 */
export const whenNotNull = /* @__PURE__ */ createWhenNot(isNull);

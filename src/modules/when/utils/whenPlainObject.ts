import { isPlainObject } from "#modules/object/guards/isPlainObject.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isPlainObject` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenPlainObject = /* @__PURE__ */ createWhen(isPlainObject);

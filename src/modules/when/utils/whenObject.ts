import { isObject } from "#modules/object/guards/isObject.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isObject` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenObject = /* @__PURE__ */ createWhen(isObject);

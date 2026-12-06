import { isBoolean } from "#modules/boolean/guards/isBoolean.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isBoolean` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenBoolean = /* @__PURE__ */ createWhen(isBoolean);

import { isNull } from "#modules/guard/guards/isNull.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isNull` accepts the candidate, otherwise `whenFalse`.
 */
export const whenNull = /* @__PURE__ */ createWhen(isNull);

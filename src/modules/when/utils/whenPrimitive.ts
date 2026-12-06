import { isPrimitive } from "#modules/guard/guards/isPrimitive.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isPrimitive` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenPrimitive = /* @__PURE__ */ createWhen(isPrimitive);

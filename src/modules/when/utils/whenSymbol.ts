import { isSymbol } from "#modules/guard/guards/isSymbol.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isSymbol` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenSymbol = /* @__PURE__ */ createWhen(isSymbol);

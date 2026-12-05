import { isRegisteredSymbol } from "#modules/guard/guards/isRegisteredSymbol.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isRegisteredSymbol` accepts the candidate,
 * otherwise `whenFalse`.
 */
export const whenRegisteredSymbol = /* @__PURE__ */ createWhen(
  isRegisteredSymbol,
);

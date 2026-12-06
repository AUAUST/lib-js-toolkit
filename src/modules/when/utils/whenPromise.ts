import { isPromise } from "#modules/async/guards/isPromise.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isPromise` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenPromise = /* @__PURE__ */ createWhen(isPromise);

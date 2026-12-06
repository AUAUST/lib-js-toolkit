import { isPromiseLike } from "#modules/async/guards/isPromiseLike.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isPromiseLike` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenPromiseLike = /* @__PURE__ */ createWhen(isPromiseLike);

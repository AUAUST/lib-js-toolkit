import { isIterable } from "#modules/iterable/guards/isIterable.ts";
import { createWhen } from "#modules/when/utils/createWhen.ts";

/**
 * Resolves `whenTrue` when `isIterable` accepts the candidate, otherwise
 * `whenFalse`.
 *
 * @pure
 */
export const whenIterable = /* @__PURE__ */ createWhen(isIterable);

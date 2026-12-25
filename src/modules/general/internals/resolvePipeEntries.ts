import { isArray } from "#modules/array/guards/isArray.ts";
import { map } from "#modules/array/utils/map.ts";
import { isBoolean } from "#modules/boolean/guards/isBoolean.ts";
import { toFunction } from "#modules/function/utils/toFunction.ts";
import type { PipeFunction } from "#modules/general/internals/PipeFunction.ts";
import type { PipeStep } from "#modules/general/internals/PipeStep.ts";
import type { Callee } from "#types";

/**
 * Resolves `pipe` and `pipeAsync` entries once, each to its condition and its
 * callback, both keeping the function they were given.
 *
 * @pure
 */
export function resolvePipeEntries(
  entries: readonly (Callee | [boolean | Callee, Callee])[],
): PipeStep[] {
  return map(entries, (entry, index) => {
    const [condition, callback] = isArray(entry) ? entry : [true, entry];

    return {
      condition: isBoolean(condition)
        ? condition
        : resolvePipeFunction(condition),
      callback: resolvePipeFunction(callback),
      index,
    };
  });
}

function resolvePipeFunction(original: Callee): PipeFunction {
  return { run: toFunction(original), original };
}

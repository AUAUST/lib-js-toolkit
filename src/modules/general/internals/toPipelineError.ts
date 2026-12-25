import { PipelineError } from "#errors/PipelineError.ts";
import type { PipeFunction } from "#modules/general/internals/PipeFunction.ts";
import type { PipeStep } from "#modules/general/internals/PipeStep.ts";

/**
 * Wraps what a function of a pipeline step threw with that function, the
 * step and its input.
 *
 * @pure
 */
export function toPipelineError(
  { index }: PipeStep,
  { original }: PipeFunction,
  thisValue: unknown,
  input: unknown,
  cause: unknown,
): PipelineError {
  return new PipelineError({
    fn: original,
    step: index,
    input,
    thisValue,
    cause,
  });
}

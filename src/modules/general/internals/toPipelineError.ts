import { PipelineError } from "#errors/PipelineError.ts";
import type { PipeStep } from "#modules/general/internals/PipeStep.ts";

/**
 * Wraps what a pipeline step threw with the step and its input.
 *
 * @pure
 */
export function toPipelineError(
  { original, index }: PipeStep,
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

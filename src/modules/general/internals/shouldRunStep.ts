import { isBoolean } from "#modules/boolean/guards/isBoolean.ts";
import { toPipelineError } from "#modules/general/internals/toPipelineError.ts";
import type { PipeStep } from "#modules/general/internals/PipeStep.ts";

/**
 * Resolves the condition of a pipeline step against its input.
 *
 * @throws {PipelineError} when the condition throws.
 * @pure
 */
export function shouldRunStep(
  step: PipeStep,
  thisValue: unknown,
  input: unknown,
): boolean {
  const { condition } = step;

  if (isBoolean(condition)) {
    return condition;
  }

  try {
    return Boolean(Reflect.apply(condition.run, thisValue, [input]));
  } catch (error) {
    throw toPipelineError(step, condition, thisValue, input, error);
  }
}

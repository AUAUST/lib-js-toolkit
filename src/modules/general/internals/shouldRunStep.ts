import { isBoolean } from "#modules/boolean/guards/isBoolean.ts";
import type { PipeStep } from "#modules/general/internals/PipeStep.ts";

/**
 * Resolves the condition of a pipeline step against its input.
 *
 * @pure
 */
export function shouldRunStep(
  { condition }: PipeStep,
  thisValue: unknown,
  input: unknown,
): boolean {
  return isBoolean(condition)
    ? condition
    : Boolean(Reflect.apply(condition, thisValue, [input]));
}

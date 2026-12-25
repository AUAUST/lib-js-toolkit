import type { Callee } from "#types";

/**
 * The error of a failed step, or step condition, in a function `pipe` or
 * `pipeAsync` returned, its `cause` holding the original one.
 */
export class PipelineError<Input = unknown> extends Error {
  public readonly name = "PipelineError";

  /**
   * The function that caused the error in the pipeline.
   */
  public readonly fn: Callee;

  /**
   * The index of the function in the pipeline where the error occurred.
   */
  public readonly step: number;

  /**
   * The value of `this`` when the error occurred.
   */
  public readonly thisValue: unknown;

  /**
   * The input that was provided to the function that caused the error.
   */
  public readonly input: Input;

  constructor({
    fn,
    step,
    input,
    thisValue,
    cause,
  }: {
    fn: Callee;
    step: number;
    input: Input;
    thisValue: unknown;
    cause: unknown;
  }) {
    const message = cause instanceof Error ? cause.message : String(cause);

    super(`Pipeline step failed: ${message}`, {
      cause,
    });

    this.fn = fn;
    this.step = step;
    this.input = input;
    this.cause = cause;
    this.thisValue = thisValue;
  }
}

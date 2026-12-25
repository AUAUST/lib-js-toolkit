import type { Callee } from "#types";

/**
 * A function given to `pipe` or `pipeAsync`, resolved once.
 */
export interface PipeFunction {
  run(this: unknown, value: unknown): unknown;
  readonly original: Callee;
}

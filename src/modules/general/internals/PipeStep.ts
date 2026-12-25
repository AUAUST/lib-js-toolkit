import type { PipeFunction } from "#modules/general/internals/PipeFunction.ts";

/**
 * A resolved entry of `pipe` or `pipeAsync`.
 */
export interface PipeStep {
  readonly condition: boolean | PipeFunction;
  readonly callback: PipeFunction;
  readonly index: number;
}

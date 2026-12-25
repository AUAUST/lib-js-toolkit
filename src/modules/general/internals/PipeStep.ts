import type { Callee } from "#types";

/**
 * A resolved entry of `pipe` or `pipeAsync`.
 */
export interface PipeStep {
  readonly condition: boolean | ((this: unknown, value: unknown) => unknown);
  callback(this: unknown, value: unknown): unknown;
  readonly original: Callee;
  readonly index: number;
}

import type { Relation } from "#extensions/eslint/types/Relation.ts";

/**
 * A native helpers cover, reached from its global, as is a method borrowed
 * through `.call`, or, for any other method, from an instance of it. Its path
 * ends with the arguments of the only call covered when it `hasArguments`.
 */
export interface Native {
  readonly path: string;
  readonly global: string;
  readonly isMethod: boolean;
  readonly hasArguments: boolean;
  readonly covering: readonly Relation[];
}

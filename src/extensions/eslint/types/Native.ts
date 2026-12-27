import type { Relation } from "#extensions/eslint/types/Relation.ts";

/**
 * A native helpers cover, reached from its global, as is a method borrowed
 * through `.call`, or, for any other method, from an instance of it.
 */
export interface Native {
  readonly path: string;
  readonly global: string;
  readonly isMethod: boolean;
  readonly covering: readonly Relation[];
}

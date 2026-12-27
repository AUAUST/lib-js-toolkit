import type { Relation } from "#extensions/eslint/types/Relation.ts";

/**
 * A native reached from its global without an instance.
 */
export interface StaticNative {
  readonly path: string;
  readonly global: string;
  readonly covering: readonly Relation[];
}

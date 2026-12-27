import type { Signature } from "#extensions/relations/types";

/**
 * What one `@native` tag declares, with the module exporting its helper and
 * the ways to call it.
 */
export interface Relation {
  readonly native: string;
  readonly relation: string;
  readonly helper: string;
  readonly module: string;
  readonly signatures: readonly Signature[];
}

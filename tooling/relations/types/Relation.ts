import type { Parameters } from "#tooling/relations/types/Parameters.ts";

/**
 * What one `@native` tag declares, with the module exporting its helper and the
 * arguments the helper takes.
 */
export interface Relation {
  readonly native: string;
  readonly relation: string;
  readonly helper: string;
  readonly module: string;
  readonly parameters: Parameters;
}

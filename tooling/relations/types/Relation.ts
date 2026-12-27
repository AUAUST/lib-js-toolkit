/**
 * What one `@native` tag declares, with the module exporting its helper.
 */
export interface Relation {
  readonly native: string;
  readonly relation: string;
  readonly helper: string;
  readonly module: string;
}

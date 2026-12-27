import type { Signature } from "#extensions/relations/types";

/**
 * What one `@native` tag declares, with the module exporting its helper, the
 * ways to call it, whether it types its result more closely than the native and
 * whether it alone infers literals as constants.
 */
export interface Relation {
  readonly native: string;
  readonly relation: string;
  readonly helper: string;
  readonly module: string;
  readonly signatures: readonly Signature[];
  readonly isRefined: boolean;
  readonly isConst: boolean;
}

import type { Rule } from "eslint";

import type { Edit } from "#extensions/eslint/types/Edit.ts";
import type { Native } from "#extensions/eslint/types/Native.ts";
import type { Relation } from "#extensions/eslint/types/Relation.ts";

/**
 * A use of a native: `write` returns the edits putting a helper there, given the
 * expression naming it; `fits` tells whether a helper surely takes what the use
 * passes the native, `isDropIn` whether the helper surely changes nothing.
 */
export interface NativeUse {
  readonly node: Rule.Node;
  readonly native: Native;
  readonly write?: ((name: string) => readonly Edit[]) | undefined;
  readonly isNullable?: boolean;
  fits(relation: Relation): boolean;
  isDropIn(relation: Relation): boolean;
}

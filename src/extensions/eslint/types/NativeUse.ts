import type { Rule } from "eslint";

import type { Edit } from "#extensions/eslint/types/Edit.ts";
import type { Native } from "#extensions/eslint/types/Native.ts";
import type { Relation } from "#extensions/eslint/types/Relation.ts";

/**
 * A use of a native: `write` returns the edits putting a helper there, given the
 * expression naming it; `isDropIn` tells whether that surely changes nothing.
 */
export interface NativeUse {
  readonly node: Rule.Node;
  readonly native: Native;
  readonly write?: ((name: string) => readonly Edit[]) | undefined;
  readonly isNullable?: boolean;
  isDropIn(relation: Relation): boolean;
}

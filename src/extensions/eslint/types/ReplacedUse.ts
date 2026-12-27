import type { Rule } from "eslint";

import type { Rewrite } from "#extensions/eslint/types/Rewrite.ts";

/**
 * Code using a helper that a rule replaces by `rewrite`, `undefined` when none
 * can be written; `isDropIn` tells whether it surely changes nothing.
 */
export interface ReplacedUse {
  readonly node: Rule.Node;
  readonly isDropIn: boolean;
  readonly rewrite: Rewrite | undefined;
}

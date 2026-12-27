import type { Rule } from "eslint";

import { isTypeAssertedNonNull } from "#extensions/eslint/internals/isTypeAssertedNonNull.ts";

/**
 * Tells whether an optional link of the chain ending in `node` can skip it.
 */
export function isShortCircuited(node: Rule.Node): boolean {
  switch (node.type) {
    case "MemberExpression": {
      return node.optional || isShortCircuited(node.object as Rule.Node);
    }

    case "CallExpression": {
      return node.optional || isShortCircuited(node.callee as Rule.Node);
    }

    default: {
      return isTypeAssertedNonNull(node) && isShortCircuited(node.expression);
    }
  }
}

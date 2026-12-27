import type { Rule, SourceCode } from "eslint";

import { readGlobalPath } from "#extensions/eslint/internals/readGlobalPath.ts";
import type { NodeOf } from "#extensions/eslint/types";

/**
 * Tells whether `node` creates a native `Set`.
 */
export function isNewSet(
  sourceCode: SourceCode,
  node: Rule.Node,
): node is NodeOf<"NewExpression"> {
  return (
    node.type === "NewExpression" &&
    readGlobalPath(node.callee as Rule.Node, sourceCode.getScope(node)) ===
      "Set"
  );
}

import type { Rule, SourceCode } from "eslint";

import { listNodes } from "#extensions/eslint/internals/listNodes.ts";

const interruptions: ReadonlySet<string> = new Set([
  "AwaitExpression",
  "BreakStatement",
  "ContinueStatement",
  "ReturnStatement",
  "ThrowStatement",
  "YieldExpression",
]);

/**
 * Tells whether running `node` may leave or suspend the block it stands in, what
 * the functions it only defines do aside.
 */
export function isInterrupting(
  sourceCode: SourceCode,
  node: Rule.Node,
): boolean {
  const nodes = listNodes(sourceCode, node, ({ type }) => {
    return !type.includes("Function");
  });

  return nodes.some((candidate) => {
    return (
      interruptions.has(candidate.type) ||
      (candidate.type === "ForOfStatement" && candidate.await) ||
      (candidate.type === "VariableDeclaration" &&
        candidate.kind === "await using")
    );
  });
}

import type { Rule, SourceCode } from "eslint";

import { getOwn } from "#modules/object/utils/getOwn.ts";

/**
 * Lists `node` and every node it holds, in the order they stand, what a node
 * refused by `isEntered` holds left out.
 */
export function listNodes(
  sourceCode: SourceCode,
  node: Rule.Node,
  isEntered: (node: Rule.Node) => boolean = () => true,
): readonly Rule.Node[] {
  if (!isEntered(node)) {
    return [node];
  }

  const names = sourceCode.visitorKeys[node.type] ?? [];

  const children = names
    .flatMap((name) => {
      return getOwn(node, name) as Rule.Node | null | undefined;
    })
    .filter((child) => child != null);

  return [
    node,
    ...children.flatMap((child) => listNodes(sourceCode, child, isEntered)),
  ];
}

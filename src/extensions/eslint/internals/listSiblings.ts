import type { Rule } from "eslint";

/**
 * Lists the statements of the block `node` stands directly in.
 */
export function listSiblings({ parent }: Rule.Node): readonly Rule.Node[] {
  return parent?.type === "BlockStatement" ||
    parent?.type === "Program" ||
    parent?.type === "StaticBlock"
    ? (parent.body as Rule.Node[])
    : [];
}

import type { Rule, SourceCode } from "eslint";

/**
 * Reads the type arguments `node` states, as `<string>`, `undefined` without any.
 */
export function readTypeArguments(
  sourceCode: SourceCode,
  node: Rule.Node | null,
): string | undefined {
  return node !== null && "typeArguments" in node && node.typeArguments != null
    ? sourceCode.getText(node.typeArguments as Rule.Node)
    : undefined;
}

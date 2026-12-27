import type { SourceCode } from "eslint";

/**
 * An import statement of a file.
 */
export type ImportDeclaration = Extract<
  SourceCode["ast"]["body"][number],
  { type: "ImportDeclaration" }
>;

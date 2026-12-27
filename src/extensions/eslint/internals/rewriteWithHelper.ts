import type { Rule, SourceCode } from "eslint";

import { findFreeName } from "#extensions/eslint/internals/findFreeName.ts";
import { findImportedHelper } from "#extensions/eslint/internals/findImportedHelper.ts";
import type { Edit, Helper, Rewrite } from "#extensions/eslint/types";

/**
 * Rewrites the code of `node` as a use of `helper`, imported unless the file
 * already does: `write` returns the edits, given the expression naming the
 * helper. Returns `undefined` in a script, which can hold no import.
 */
export function rewriteWithHelper(
  sourceCode: SourceCode,
  node: Rule.Node,
  helper: Helper,
  write: (name: string) => readonly Edit[],
): Rewrite | undefined {
  const imported = findImportedHelper(sourceCode, node, helper);

  if (imported !== undefined) {
    return { edits: write(imported.name), helper: imported };
  }

  if (sourceCode.ast.sourceType !== "module") {
    return;
  }

  const name = findFreeName(sourceCode, helper.helper);

  return {
    edits: write(name),
    helper: { ...helper, name },
  };
}

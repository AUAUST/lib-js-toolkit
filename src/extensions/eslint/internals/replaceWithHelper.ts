import type { Rule, SourceCode } from "eslint";

import { findFreeName } from "#extensions/eslint/internals/findFreeName.ts";
import { findImportedHelper } from "#extensions/eslint/internals/findImportedHelper.ts";
import { replaceCode } from "#extensions/eslint/internals/replaceCode.ts";
import type { Edit, Helper, Replacement } from "#extensions/eslint/types";

/**
 * Replaces the code of `node` by a use of `helper`, imported unless the file
 * already does: `write` returns the edits, given the expression naming the
 * helper. Returns `undefined` in a script, which can hold no import.
 */
export function replaceWithHelper(
  sourceCode: SourceCode,
  node: Rule.Node,
  helper: Helper,
  write: (name: string) => readonly Edit[],
): Replacement | undefined {
  const imported = findImportedHelper(sourceCode, node, helper);

  if (imported !== undefined) {
    return replaceCode(sourceCode, write(imported.name), imported);
  }

  if (sourceCode.ast.sourceType !== "module") {
    return;
  }

  const name = findFreeName(sourceCode, helper.helper);

  return replaceCode(sourceCode, write(name), { ...helper, name });
}

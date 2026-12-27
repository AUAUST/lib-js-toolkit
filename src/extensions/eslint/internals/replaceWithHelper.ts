import type { Rule, SourceCode } from "eslint";

import { findImportedName } from "#extensions/eslint/internals/findImportedName.ts";
import { importHelper } from "#extensions/eslint/internals/importHelper.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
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
  const imported = findImportedName(sourceCode, node, readHelper(helper));

  if (imported !== undefined) {
    return replaceCode(sourceCode, write(imported));
  }

  const added = importHelper(sourceCode, helper);

  return added && replaceCode(sourceCode, [added.edit, ...write(added.name)]);
}

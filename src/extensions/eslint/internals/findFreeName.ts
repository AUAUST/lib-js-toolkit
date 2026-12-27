import type { SourceCode } from "eslint";

import { capitalize } from "#modules/string/utils/capitalize.ts";

function isTaken({ scopeManager }: SourceCode, name: string): boolean {
  const [globalScope] = scopeManager.scopes;

  const isReferenced = globalScope?.through.some(({ identifier }) => {
    return "name" in identifier && identifier.name === name;
  });

  return (
    isReferenced ||
    scopeManager.scopes.some(({ set }) => {
      const variable = set.get(name);

      return (
        variable !== undefined &&
        (variable.defs.length > 0 || variable.references.length > 0)
      );
    })
  );
}

/**
 * Finds a name to import `helper` under that nothing in the file uses.
 */
export function findFreeName(sourceCode: SourceCode, helper: string): string {
  const prefixed = `toolkit${capitalize(helper)}`;

  let name = helper;

  for (let count = 1; isTaken(sourceCode, name); count++) {
    name = count === 1 ? prefixed : `${prefixed}${count}`;
  }

  return name;
}

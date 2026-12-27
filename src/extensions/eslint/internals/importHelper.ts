import type { SourceCode } from "eslint";

import { isTypeImport } from "#extensions/eslint/internals/isTypeImport.ts";
import { capitalize } from "#modules/string/utils/capitalize.ts";
import type { Edit, Helper } from "#extensions/eslint/types";

const attachedCommentPattern = /^\*|-next-line|^\s*@ts-(?:expect-error|ignore)/u;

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

function findFreeName(sourceCode: SourceCode, helper: string): string {
  const prefixed = `toolkit${capitalize(helper)}`;

  let name = helper;

  for (let count = 1; isTaken(sourceCode, name); count++) {
    name = count === 1 ? prefixed : `${prefixed}${count}`;
  }

  return name;
}

function findStart(sourceCode: SourceCode): number {
  const { body, range } = sourceCode.ast;

  const first = body.find((statement) => {
    return !("directive" in statement && statement.directive);
  });

  if (first === undefined) {
    return range[1];
  }

  const comment = sourceCode.getCommentsBefore(first).at(-1);

  const isAttached = (
    comment?.loc != null &&
    first.loc != null &&
    comment.loc.end.line + 1 >= first.loc.start.line &&
    attachedCommentPattern.test(comment.value)
  );

  return (isAttached ? comment.range : first.range)?.[0] ?? range[0];
}

/**
 * Adds an import of a helper to a module, under a name nothing in the file uses;
 * returns that name with the edit, `undefined` in a script.
 */
export function importHelper(
  sourceCode: SourceCode,
  { helper, entry }: Helper,
): { name: string; edit: Edit } | undefined {
  const { body, sourceType } = sourceCode.ast;

  if (sourceType !== "module") {
    return;
  }

  const name = findFreeName(sourceCode, helper);
  const specifier = name === helper ? helper : `${helper} as ${name}`;
  const declaration = `import { ${specifier} } from ${JSON.stringify(entry)};`;

  function insert(position: number, text: string) {
    return {
      name,
      edit: { range: [position, position], text },
    } as const;
  }

  const imports = body.filter((node) => node.type === "ImportDeclaration");

  const extended = imports
    .filter(({ source, ...node }) => {
      return source.value === entry && !isTypeImport({ source, ...node });
    })
    .map(({ specifiers }) => specifiers.at(-1))
    .find((last) => last?.type === "ImportSpecifier");

  if (extended) {
    return insert(sourceCode.getRange(extended)[1], `, ${specifier}`);
  }

  const lastImport = imports.at(-1);

  return lastImport
    ? insert(sourceCode.getRange(lastImport)[1], `\n${declaration}`)
    : insert(findStart(sourceCode), `${declaration}\n\n`);
}

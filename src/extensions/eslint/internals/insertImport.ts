import type { SourceCode } from "eslint";

import type { Edit, ImportDeclaration } from "#extensions/eslint/types";

type Located = Parameters<SourceCode["getLoc"]>[0];

const attachedCommentPattern = /^\*|-next-line|^\s*@ts-(?:expect-error|ignore)/u;

function findStart(sourceCode: SourceCode): number {
  const { body, range } = sourceCode.ast;

  const first = body.find((statement) => {
    return !("directive" in statement && statement.directive);
  });

  if (first === undefined) {
    return range[1];
  }

  let start: Located = first;

  for (const comment of sourceCode.getCommentsBefore(first).toReversed()) {
    const isAttached = (
      sourceCode.getLoc(comment).end.line + 1 >=
        sourceCode.getLoc(start).start.line &&
      attachedCommentPattern.test(comment.value)
    );

    if (!isAttached) {
      break;
    }

    start = comment;
  }

  return sourceCode.getRange(start)[0];
}

/**
 * Finds where the line of an import ends, the comments beside it included.
 */
function findEnd(sourceCode: SourceCode, node: ImportDeclaration): number {
  const { line } = sourceCode.getLoc(node).end;

  const comment = sourceCode.getCommentsAfter(node).findLast((candidate) => {
    return sourceCode.getLoc(candidate).start.line === line;
  });

  return sourceCode.getRange(comment ?? node)[1];
}

/**
 * Inserts `declaration`, an import, after those of the file, or before
 * its first statement.
 */
export function insertImport(
  sourceCode: SourceCode,
  declaration: string,
): Edit {
  const lastImport = sourceCode.ast.body.findLast((node) => {
    return node.type === "ImportDeclaration";
  });

  const position = lastImport
    ? findEnd(sourceCode, lastImport)
    : findStart(sourceCode);

  return {
    range: [position, position],
    text: lastImport ? `\n${declaration}` : `${declaration}\n\n`,
  };
}

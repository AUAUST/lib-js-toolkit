import type { SourceCode } from "eslint";

import type { Edit, ImportDeclaration } from "#extensions/eslint/types";

type Specifier = ImportDeclaration["specifiers"][number];

function dropDeclaration(
  sourceCode: SourceCode,
  declaration: ImportDeclaration,
): Edit {
  const { text } = sourceCode;
  const [start, end] = sourceCode.getRange(declaration);
  const isFirst = text.slice(0, start).trim() === "";
  const spacing = isFirst ? /^\s*/u : /^[^\S\n]*\n?/u;
  const [following = ""] = spacing.exec(text.slice(end)) ?? [];

  return { range: [start, end + following.length], text: "" };
}

/**
 * Drops a specifier with the comma before it when one that stays precedes it,
 * otherwise with the one after, so edits dropping neighbours never overlap.
 */
function dropSpecifier(
  sourceCode: SourceCode,
  specifier: Specifier,
  isPreceded: boolean,
): Edit {
  const [start, end] = sourceCode.getRange(specifier);
  const before = sourceCode.getTokenBefore(specifier);
  const [after, next] = sourceCode.getTokensAfter(specifier, 2);

  if (isPreceded && before?.value === ",") {
    return { range: [before.range[0], end], text: "" };
  }

  return {
    range: [start, after?.value === "," && next ? next.range[0] : end],
    text: "",
  };
}

/**
 * Drops the `unused` specifiers of `declaration`, whole when it keeps none.
 */
export function dropSpecifiers(
  sourceCode: SourceCode,
  declaration: ImportDeclaration,
  unused: ReadonlySet<Specifier>,
): readonly Edit[] {
  const { specifiers } = declaration;
  const isUnused = (specifier: Specifier) => unused.has(specifier);

  if (specifiers.every(isUnused)) {
    return [dropDeclaration(sourceCode, declaration)];
  }

  const firstKept = specifiers.findIndex((specifier) => {
    return specifier.type === "ImportSpecifier" && !isUnused(specifier);
  });

  return specifiers.flatMap((specifier, index) => {
    const isPreceded = firstKept !== -1 && firstKept < index;

    return isUnused(specifier)
      ? [dropSpecifier(sourceCode, specifier, isPreceded)]
      : [];
  });
}

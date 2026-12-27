import type { Rule, Scope, SourceCode } from "eslint";

import { listImports } from "#extensions/eslint/internals/listImports.ts";
import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import type { Edit } from "#extensions/eslint/types";

type Identifier = Extract<Rule.Node, { type: "Identifier" }>;

type ToolkitImport = ReturnType<typeof listImports>[number];

function dropDeclaration(
  { text }: SourceCode,
  [start, end]: Edit["range"],
): Edit {
  const isFirst = text.slice(0, start).trim() === "";
  const spacing = isFirst ? /^\s*/u : /^[^\S\n]*\n?/u;
  const [following = ""] = spacing.exec(text.slice(end)) ?? [];

  return { range: [start, end + following.length], text: "" };
}

function dropSpecifier(
  sourceCode: SourceCode,
  { declaration, specifier }: ToolkitImport,
): Edit {
  if (declaration.specifiers.length === 1) {
    return dropDeclaration(sourceCode, sourceCode.getRange(declaration));
  }

  const [start, end] = sourceCode.getRange(specifier);
  const before = sourceCode.getTokenBefore(specifier);
  const [after, next] = sourceCode.getTokensAfter(specifier, 2);

  if (before?.value === ",") {
    return { range: [before.range[0], end], text: "" };
  }

  return {
    range: [start, after?.value === "," && next ? next.range[0] : end],
    text: "",
  };
}

/**
 * Drops each import of toolkit that `edits`, dropping code, leave without a use.
 */
export function dropImports(
  sourceCode: SourceCode,
  edits: readonly Edit[],
): readonly Edit[] {
  function isDropped({ identifier }: Scope.Reference): boolean {
    const [start, end] = sourceCode.getRange(identifier as Identifier);

    return edits.some(({ range }) => {
      return range[0] <= start && end <= range[1];
    });
  }

  return listImports(sourceCode)
    .filter(({ specifier }) => {
      return sourceCode.getDeclaredVariables(specifier).every((variable) => {
        return (
          isNonEmptyArray(variable.references) &&
          variable.references.every(isDropped)
        );
      });
    })
    .map((dropped) => dropSpecifier(sourceCode, dropped));
}

import type { Rule, SourceCode } from "eslint";

import { dropSpecifiers } from "#extensions/eslint/internals/dropSpecifiers.ts";
import { findExtensibleImport } from "#extensions/eslint/internals/findExtensibleImport.ts";
import { isRootExport } from "#extensions/eslint/internals/isRootExport.ts";
import { listImports } from "#extensions/eslint/internals/listImports.ts";
import { placeImport } from "#extensions/eslint/internals/placeImport.ts";
import { replaceCode } from "#extensions/eslint/internals/replaceCode.ts";
import { reportReplacement } from "#extensions/eslint/internals/reportReplacement.ts";
import type { Edit, ImportDeclaration } from "#extensions/eslint/types";

type ToolkitImport = ReturnType<typeof listImports>[number];

/**
 * Moves `imports` to `target`, the file's import of the root, or to a new one.
 */
function mergeImports(
  sourceCode: SourceCode,
  imports: readonly ToolkitImport[],
  target: ImportDeclaration | undefined,
): readonly Edit[] {
  const specifiers = new Set(imports.map(({ specifier }) => specifier));
  const declarations = new Set(imports.map(({ declaration }) => declaration));
  const names = [...specifiers].map((node) => sourceCode.getText(node));

  const emptied = target
    ? undefined
    : [...declarations].find((declaration) => {
        return declaration.specifiers.every((node) => specifiers.has(node));
      });

  return [
    placeImport(sourceCode, names.join(", "), __NAME__, target, emptied),
    ...[...declarations].flatMap((declaration) => {
      return declaration === emptied
        ? []
        : dropSpecifiers(sourceCode, declaration, specifiers);
    }),
  ];
}

/**
 * The rule reporting helpers the root exports, imported from several entries.
 */
export const preferRootImport: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Import helpers of several entries from the root exporting them.",
    },
    fixable: "code",
    hasSuggestions: true,
    messages: {
      scattered: "Import from `{{entry}}` the helpers it exports, rather than from several entries.",
      merge: "Merge them into one import of `{{entry}}`.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    return {
      Program() {
        const imports = listImports(sourceCode).filter(({ name, value }) => {
          return name !== undefined && isRootExport(name, value);
        });

        const target = findExtensibleImport(sourceCode, __NAME__);
        const moved = imports.filter((item) => item.declaration !== target);

        const entries = new Set(
          imports.map(({ declaration }) => declaration.source.value),
        );

        const [first] = moved;

        if (first === undefined || entries.size < 2) {
          return;
        }

        const data = { entry: __NAME__ };

        reportReplacement(
          context,
          {
            node: first.declaration as Rule.Node,
            messageId: "scattered",
            data,
          },
          [
            {
              ...replaceCode(
                sourceCode,
                mergeImports(sourceCode, moved, target),
              ),
              isDropIn: true,
              messageId: "merge",
              data,
            },
          ],
        );
      },
    };
  },
};

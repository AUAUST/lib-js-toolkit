import type { SourceCode } from "eslint";

import { dropImports } from "#extensions/eslint/internals/dropImports.ts";
import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import type { Edit, Replacement } from "#extensions/eslint/types";

/**
 * Replaces code by `edits`, which never overlap, dropping the imports of toolkit
 * they leave unused. As another fix of the same pass may come to use a dropped
 * import, a replacement dropping one spans the file, so ESLint applies it alone.
 */
export function replaceCode(
  sourceCode: SourceCode,
  edits: readonly Edit[],
): Replacement {
  const { length } = sourceCode.text;
  const dropped = dropImports(sourceCode, edits);

  const bounds: readonly Edit[] = isNonEmptyArray(dropped)
    ? [
        { range: [0, 0], text: "" },
        { range: [length, length], text: "" },
      ]
    : [];

  const all = [...edits, ...dropped, ...bounds];

  return {
    isLossless: !sourceCode.getAllComments().some((comment) => {
      const [start, end] = sourceCode.getRange(comment);

      return all.some(({ range }) => {
        return range[0] < end && start < range[1];
      });
    }),
    fix(fixer) {
      return all.map(({ range: [start, end], text }) => {
        return fixer.replaceTextRange([start, end], text);
      });
    },
  };
}

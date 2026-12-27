import type { SourceCode } from "eslint";

import { editImports } from "#extensions/eslint/internals/editImports.ts";
import { max } from "#modules/math/utils/max.ts";
import type {
  Edit,
  ImportedHelper,
  Replacement,
} from "#extensions/eslint/types";

/**
 * Adds the spaces keeping the words an edit brings side by side apart, as in
 * `return(Math).max()`.
 */
function separate({ text }: SourceCode, { range, text: added }: Edit): Edit {
  const [start, end] = range;

  const before = text.slice(max(start - 2, 0), start);
  const after = text.slice(end, end + 2);

  const isGlued = (left: string, right: string) => {
    return (
      /[$\p{ID_Continue}]$/u.test(left) && /^[$\p{ID_Continue}]/u.test(right)
    );
  };

  const leading = isGlued(before, added || after) ? " " : "";
  const trailing = isGlued(added, after) ? " " : "";

  return { range, text: `${leading}${added}${trailing}` };
}

/**
 * Replaces code by `edits`, which never overlap, with the imports of toolkit
 * they leave unused or, for `helper`, need. As another fix of the same pass may
 * come to use a dropped import, a replacement dropping one spans the file.
 */
export function replaceCode(
  sourceCode: SourceCode,
  edits: readonly Edit[],
  helper?: ImportedHelper,
): Replacement {
  const { length } = sourceCode.text;
  const imports = editImports(sourceCode, edits, helper);
  const isDropping = imports.some(({ range: [start, end] }) => start < end);

  const bounds: readonly Edit[] = isDropping
    ? [
        { range: [0, 0], text: "" },
        { range: [length, length], text: "" },
      ]
    : [];

  const all = [...imports, ...edits, ...bounds].map((edit) => {
    return separate(sourceCode, edit);
  });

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

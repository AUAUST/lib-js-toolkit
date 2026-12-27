import type { SourceCode } from "eslint";

import { editImports } from "#extensions/eslint/internals/editImports.ts";
import { isDropped } from "#extensions/eslint/internals/isDropped.ts";
import { max } from "#modules/math/utils/max.ts";
import type { Edit, Replacement, Rewrite } from "#extensions/eslint/types";

/**
 * Adds the spaces keeping the words an edit brings side by side apart, as in
 * `return(Math).max()`.
 */
function separate({ text }: SourceCode, edit: Edit): Edit {
  const { range, text: added } = edit;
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

  return { ...edit, text: `${leading}${added}${trailing}` };
}

/**
 * Replaces code by `rewrites`, whose edits never overlap, with the imports
 * of toolkit they leave unused or need, one helper at most. As another fix
 * of the same pass may come to use a dropped import, a replacement dropping
 * one spans the file.
 */
export function replaceCode(
  sourceCode: SourceCode,
  rewrites: readonly Rewrite[],
): Replacement {
  const { length } = sourceCode.text;
  const edits = rewrites.flatMap((rewrite) => rewrite.edits);
  const imports = editImports(sourceCode, rewrites);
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
      return isDropped(all, sourceCode.getRange(comment));
    }),
    fix(fixer) {
      return all.map(({ range: [start, end], text }) => {
        return fixer.replaceTextRange([start, end], text);
      });
    },
  };
}

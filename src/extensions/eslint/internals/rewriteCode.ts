import type { Rule, SourceCode } from "eslint";

import { isString } from "#modules/string/guards/isString.ts";
import type { Edit } from "#extensions/eslint/types";

/**
 * Rewrites the code of `node` as `parts`, each a text or a range of `node` to
 * repeat as written, in any order.
 */
export function rewriteCode(
  sourceCode: SourceCode,
  node: Rule.Node,
  parts: readonly (string | Edit["range"])[],
): Edit {
  return {
    range: sourceCode.getRange(node),
    text: parts
      .map((part) => {
        return isString(part) ? part : sourceCode.text.slice(...part);
      })
      .join(""),
    kept: parts.flatMap((part) => {
      return isString(part) ? [] : [part];
    }),
  };
}

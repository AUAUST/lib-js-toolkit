import type { Rule } from "eslint";

import { isDelimited } from "#extensions/eslint/internals/isDelimited.ts";
import { reportUses } from "#extensions/eslint/internals/reportUses.ts";
import { rewriteCode } from "#extensions/eslint/internals/rewriteCode.ts";
import type { Edit } from "#extensions/eslint/types";

/**
 * Reports `node` with the operation `syntax`, written as `parts`, offered
 * in its place.
 */
export function reportOperation(
  context: Rule.RuleContext,
  node: Rule.Node,
  syntax: string,
  offerId: string,
  parts: readonly (string | Edit["range"])[],
): void {
  const { sourceCode } = context;

  const edit = rewriteCode(
    sourceCode,
    node,
    isDelimited(sourceCode, node) ? parts : ["(", ...parts, ")"],
  );

  reportUses(
    context,
    [
      {
        node,
        isDropIn: false,
        rewrite: { edits: [edit] },
      },
    ],
    {
      messageId: "syntax",
      offerId,
      data: { syntax },
    },
  );
}

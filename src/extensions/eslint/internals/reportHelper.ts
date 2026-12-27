import type { Rule } from "eslint";

import { replaceCode } from "#extensions/eslint/internals/replaceCode.ts";
import { reportReplacement } from "#extensions/eslint/internals/reportReplacement.ts";
import { rewriteWithHelper } from "#extensions/eslint/internals/rewriteWithHelper.ts";
import type { Edit, Helper } from "#extensions/eslint/types";

/**
 * Code a single helper covers: `write` returns the edits putting it there, given
 * the expression naming it, `undefined` when none can be written; `isDropIn`
 * tells whether they surely change nothing.
 */
interface HelperReport {
  readonly node: Rule.Node;
  readonly helper: Helper;
  readonly messageId: string;
  readonly offerId: string;
  readonly isDropIn: boolean;
  readonly write: ((name: string) => readonly Edit[]) | undefined;
}

/**
 * Reports code with the use of a helper offered in its place, both messages given
 * the helper's name and entry.
 */
export function reportHelper(
  context: Rule.RuleContext,
  { node, helper, messageId, offerId, isDropIn, write }: HelperReport,
): void {
  const { sourceCode } = context;

  const data = { ...helper };
  const rewrite = write && rewriteWithHelper(sourceCode, node, helper, write);

  reportReplacement(
    context,
    {
      node,
      messageId,
      data,
    },
    rewrite
      ? [
          {
            ...replaceCode(sourceCode, [rewrite]),
            isDropIn,
            messageId: offerId,
            data,
          },
        ]
      : [],
  );
}

import type { Rule, SourceCode } from "eslint";

import { findUnusedImports } from "#extensions/eslint/internals/findUnusedImports.ts";
import { isDropped } from "#extensions/eslint/internals/isDropped.ts";
import { listReferences } from "#extensions/eslint/internals/listReferences.ts";
import { replaceCode } from "#extensions/eslint/internals/replaceCode.ts";
import { reportReplacement } from "#extensions/eslint/internals/reportReplacement.ts";
import type { ReplacedUse, Rewrite } from "#extensions/eslint/types";

interface Messages {
  readonly messageId: string;
  readonly offerId: string;
  readonly data?: Record<string, string>;
}

/**
 * Groups the rewrites of `fixes` using the same import when together they leave
 * it unused, as each alone would keep it.
 */
function groupJoined(
  sourceCode: SourceCode,
  fixes: readonly Rewrite[],
): readonly (readonly Rewrite[])[] {
  return [...findUnusedImports(sourceCode, fixes).keys()].map((specifier) => {
    const references = listReferences(sourceCode, specifier);

    return fixes.filter(({ edits }) => {
      return references.some((range) => isDropped(edits, range));
    });
  });
}

/**
 * Reports code a rule replaces, each under the same messages. Autofixes
 * given at once replace together the uses of an import that this leaves
 * unused, and drop it.
 */
export function reportUses(
  context: Rule.RuleContext,
  uses: readonly ReplacedUse[],
  { messageId, offerId, data = {} }: Messages,
): void {
  const { sourceCode } = context;

  const fixes = uses.flatMap(({ isDropIn, rewrite }) => {
    return isDropIn && rewrite && replaceCode(sourceCode, [rewrite]).isLossless
      ? [rewrite]
      : [];
  });

  const groups = groupJoined(sourceCode, fixes);

  for (const { node, isDropIn, rewrite } of uses) {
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
              ...replaceCode(
                sourceCode,
                groups.find((group) => group.includes(rewrite)) ?? [rewrite],
              ),
              isDropIn,
              messageId: offerId,
              data,
            },
          ]
        : [],
    );
  }
}

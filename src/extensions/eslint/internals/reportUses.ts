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
 * Lists the rewrites to apply along with `rewrite`: all of `fixes` using the same
 * import when they leave it unused, as each alone would keep it, else itself.
 */
function listJoined(
  sourceCode: SourceCode,
  rewrite: Rewrite,
  fixes: readonly Rewrite[],
): readonly Rewrite[] {
  if (!fixes.includes(rewrite)) {
    return [rewrite];
  }

  for (const specifier of findUnusedImports(sourceCode, fixes).keys()) {
    const references = listReferences(sourceCode, specifier);

    const joined = fixes.filter(({ edits }) => {
      return references.some((range) => isDropped(edits, range));
    });

    if (joined.includes(rewrite)) {
      return joined;
    }
  }

  return [rewrite];
}

/**
 * Reports the uses of a helper a rule replaces in a file, all at once: autofixes
 * replace them together when that leaves the helper's import unused, and drop it.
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
                listJoined(sourceCode, rewrite, fixes),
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

import type { Rule } from "eslint";

import type { Offer } from "#extensions/eslint/types";

interface Report {
  readonly node: Rule.Node;
  readonly messageId: string;
  readonly data?: Record<string, string>;
}

/**
 * Reports code with the replacements offered for it, the best first: that one
 * is an autofix when it changes nothing and drops no comment, otherwise all are
 * suggestions. Without any, the report stands alone.
 */
export function reportReplacement(
  context: Rule.RuleContext,
  report: Report,
  offers: readonly Offer[],
): void {
  const [best] = offers;

  context.report({
    ...report,
    ...(best?.isDropIn && best.isLossless
      ? { fix: best.fix }
      : {
          suggest: offers.map(({ messageId, data = {}, fix }) => {
            return {
              messageId,
              data,
              fix,
            };
          }),
        }),
  });
}

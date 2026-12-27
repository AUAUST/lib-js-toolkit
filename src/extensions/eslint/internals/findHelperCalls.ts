import type { SourceCode } from "eslint";

import { findHelperUses } from "#extensions/eslint/internals/findHelperUses.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import type { Helper } from "#extensions/eslint/types";

/**
 * Finds each call of `helper` in the file, however it imports it, optional
 * calls aside.
 */
export function findHelperCalls(
  sourceCode: SourceCode,
  helper: Helper,
): ReadonlySet<object> {
  const calls = findHelperUses(sourceCode, readHelper(helper)).flatMap(
    ({ node }) => {
      const { parent } = node;

      const isCall = (
        parent?.type === "CallExpression" &&
        parent.callee === node &&
        !parent.optional
      );

      return isCall ? [parent] : [];
    },
  );

  return new Set(calls);
}

import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { defineHelper } from "#extensions/eslint/internals/defineHelper.ts";
import { findHelperUses } from "#extensions/eslint/internals/findHelperUses.ts";
import { isOperand } from "#extensions/eslint/internals/isOperand.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import { readOnlyArgument } from "#extensions/eslint/internals/readOnlyArgument.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { reportUses } from "#extensions/eslint/internals/reportUses.ts";
import type { ReplacedUse } from "#extensions/eslint/types";

const toPromise = defineHelper("toPromise", "async");

/**
 * Reads a use as the call of a value awaited at once, `undefined` for any other.
 */
function readRedundant(
  sourceCode: SourceCode,
  node: Rule.Node,
): ReplacedUse | undefined {
  const call = node.parent;

  if (
    call?.type !== "CallExpression" ||
    call.callee !== node ||
    call.parent.type !== "AwaitExpression"
  ) {
    return;
  }

  const input = readOnlyArgument(call);

  if (input === undefined) {
    return;
  }

  const isBare = (
    (isOperand(input) && !isParenthesized(node, sourceCode)) ||
    isParenthesized(input, sourceCode)
  );

  const edits = replaceAround(
    sourceCode,
    sourceCode.getRange(call),
    input,
    isBare ? "" : "(",
    isBare ? "" : ")",
  );

  return {
    node: call,
    isDropIn: readTypeArguments(sourceCode, call) === undefined,
    rewrite: { edits },
  };
}

/**
 * The rule reporting `toPromise` on a value awaited at once, which `await`
 * adopts by itself.
 */
export const noRedundantToPromise: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Await a value without converting it by `toPromise` first.",
    },
    fixable: "code",
    hasSuggestions: true,
    messages: {
      redundant: "`await` takes any value: `toPromise` is redundant.",
      unwrap: "Await the value itself.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    return {
      "Program:exit"() {
        const uses = findHelperUses(sourceCode, readHelper(toPromise)).flatMap(
          ({ node }) => {
            return readRedundant(sourceCode, node) ?? [];
          },
        );

        reportUses(context, uses, {
          messageId: "redundant",
          offerId: "unwrap",
        });
      },
    };
  },
};

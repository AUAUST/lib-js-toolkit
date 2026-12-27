import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { findHelperUses } from "#extensions/eslint/internals/findHelperUses.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { replaceCode } from "#extensions/eslint/internals/replaceCode.ts";
import { reportReplacement } from "#extensions/eslint/internals/reportReplacement.ts";
import type { Edit, Helper } from "#extensions/eslint/types";

type HelperUse = ReturnType<typeof findHelperUses>[number];

interface RedundantUse extends HelperUse {
  readonly call: Rule.Node;
  readonly edits: readonly Edit[];
  readonly isDropIn: boolean;
}

const toPromise: Helper = {
  helper: "toPromise",
  entry: `${__NAME__}/async`,
};

const operands: ReadonlySet<string> = new Set([
  "ArrayExpression",
  "AwaitExpression",
  "CallExpression",
  "ChainExpression",
  "Identifier",
  "ImportExpression",
  "Literal",
  "MemberExpression",
  "NewExpression",
  "ObjectExpression",
  "TemplateLiteral",
  "ThisExpression",
]);

/**
 * Reads a use as the call of a value awaited at once, `undefined` for any other.
 */
function readRedundant(
  sourceCode: SourceCode,
  use: HelperUse,
): RedundantUse | undefined {
  const { node } = use;
  const call = node.parent;

  if (
    call?.type !== "CallExpression" ||
    call.callee !== node ||
    call.parent.type !== "AwaitExpression"
  ) {
    return;
  }

  const [input, ...others] = call.arguments;

  if (
    input === undefined ||
    input.type === "SpreadElement" ||
    others.length > 0
  ) {
    return;
  }

  const isOperand = (
    (operands.has(input.type) && !isParenthesized(node, sourceCode)) ||
    isParenthesized(input, sourceCode)
  );

  const edits = replaceAround(
    sourceCode,
    sourceCode.getRange(call),
    input as Rule.Node,
    isOperand ? "" : "(",
    isOperand ? "" : ")",
  );

  return {
    ...use,
    call,
    edits,
    isDropIn: (
      readTypeArguments(sourceCode, call) === undefined &&
      replaceCode(sourceCode, edits).isLossless
    ),
  };
}

/**
 * Lists the uses to replace along with `use`: every use of its import when all can
 * go at once, as one left for a later pass would lose the import, else itself.
 */
function listReplaced(
  use: RedundantUse,
  uses: readonly RedundantUse[],
): readonly RedundantUse[] {
  const replaced = uses.filter(({ variable, isDropIn }) => {
    return isDropIn && variable === use.variable;
  });

  return replaced.length === use.variable.references.length ? replaced : [use];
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
          (use) => {
            return readRedundant(sourceCode, use) ?? [];
          },
        );

        for (const use of uses) {
          const replacement = replaceCode(
            sourceCode,
            listReplaced(use, uses).flatMap(({ edits }) => edits),
          );

          reportReplacement(
            context,
            {
              node: use.call,
              messageId: "redundant",
            },
            [
              {
                ...replacement,
                isDropIn: use.isDropIn,
                messageId: "unwrap",
              },
            ],
          );
        }
      },
    };
  },
};

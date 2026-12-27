import { findVariable, getPropertyName } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { defineHelper } from "#extensions/eslint/internals/defineHelper.ts";
import { findHelperUses } from "#extensions/eslint/internals/findHelperUses.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import { replaceCode } from "#extensions/eslint/internals/replaceCode.ts";
import { reportReplacement } from "#extensions/eslint/internals/reportReplacement.ts";
import { rewriteCode } from "#extensions/eslint/internals/rewriteCode.ts";
import type { Helper } from "#extensions/eslint/types";

function defineHelpers(
  module: string,
  helpers: readonly string[],
): readonly Helper[] {
  return helpers.map((helper) => defineHelper(helper, module));
}

const resolvers: readonly Helper[] = [
  ...defineHelpers("general", ["value"]),
  ...defineHelpers("function", [
    "attempt",
    "attemptAsync",
    "call",
    "tryCall",
    "tryCallAsync",
  ]),
];

const indexedHelpers: readonly Helper[] = [
  ...defineHelpers("array", [
    "deduplicateBy",
    "duplicatesBy",
    "every",
    "filter",
    "filterMap",
    "find",
    "findIndex",
    "findLast",
    "findLastIndex",
    "flatMap",
    "forEach",
    "from",
    "groupBy",
    "groupByToMap",
    "keyBy",
    "keyByToMap",
    "map",
    "partition",
    "pullBy",
    "retain",
    "some",
    "toDeduplicatedBy",
    "transform",
  ]),
  ...defineHelpers("iterable", [
    "duplicatesBy",
    "every",
    "filter",
    "filterMap",
    "find",
    "flatMap",
    "groupBy",
    "groupByToMap",
    "keyBy",
    "keyByToMap",
    "map",
    "partition",
    "some",
    "uniqueBy",
  ]),
];

const indexedMethods: ReadonlySet<string> = new Set([
  "every",
  "filter",
  "find",
  "findIndex",
  "findLast",
  "findLastIndex",
  "flatMap",
  "forEach",
  "map",
  "some",
]);

/**
 * Tells whether `callee` calls its argument at `position` with each item
 * and its index.
 */
function isIndexedCallback(
  sourceCode: SourceCode,
  callee: Rule.Node,
  position: number,
): boolean {
  const indexed = indexedHelpers.find((helper) => {
    return findHelperUses(sourceCode, readHelper(helper)).some(({ node }) => {
      return node === callee;
    });
  });

  if (indexed) {
    return position === 1 || (position === 2 && indexed.helper === "filterMap");
  }

  return (
    position === 0 &&
    callee.type === "MemberExpression" &&
    indexedMethods.has(
      getPropertyName(callee, sourceCode.getScope(callee)) ?? "",
    )
  );
}

/**
 * Tells whether `node` is given as it is to a function calling it with each
 * item and its index.
 */
function isPassedBare(sourceCode: SourceCode, node: Rule.Node): boolean {
  const { parent } = node;

  if (parent?.type !== "CallExpression") {
    return false;
  }

  const position = parent.arguments.findIndex((argument) => argument === node);

  const isPositionKnown = parent.arguments
    .slice(0, position)
    .every(({ type }) => type !== "SpreadElement");

  return (
    position >= 0 &&
    isPositionKnown &&
    isIndexedCallback(sourceCode, parent.callee as Rule.Node, position)
  );
}

/**
 * Finds a name for a parameter hiding no variable where `node` stands.
 */
function findParameterName(sourceCode: SourceCode, node: Rule.Node): string {
  const scope = sourceCode.getScope(node);

  let name = "item";

  for (let count = 2; findVariable(scope, name) !== null; count++) {
    name = `item${count}`;
  }

  return name;
}

/**
 * The rule reporting a helper forwarding its arguments given as it is to what
 * calls it with each item, whose index it would forward too.
 */
export const noBareResolver: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: {
      description: "Pass each item alone to a helper forwarding its arguments.",
    },
    hasSuggestions: true,
    messages: {
      bare: "`{{helper}}` forwards the index of each item to the function it calls.",
      wrap: "Pass the item alone.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    return {
      "Program:exit"() {
        for (const resolver of resolvers) {
          for (const { node } of findHelperUses(
            sourceCode,
            readHelper(resolver),
          )) {
            if (!isPassedBare(sourceCode, node)) {
              continue;
            }

            const name = findParameterName(sourceCode, node);

            const edit = rewriteCode(sourceCode, node, [
              `(${name}) => `,
              sourceCode.getRange(node),
              `(${name})`,
            ]);

            reportReplacement(
              context,
              {
                node,
                messageId: "bare",
                data: { helper: resolver.helper },
              },
              [
                {
                  ...replaceCode(sourceCode, [{ edits: [edit] }]),
                  isDropIn: false,
                  messageId: "wrap",
                },
              ],
            );
          }
        }
      },
    };
  },
};

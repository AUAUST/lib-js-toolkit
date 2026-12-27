import { getPropertyName } from "@eslint-community/eslint-utils";
import type { Rule } from "eslint";

import { defineHelper } from "#extensions/eslint/internals/defineHelper.ts";
import { findHelperCalls } from "#extensions/eslint/internals/findHelperCalls.ts";
import { findHelperUses } from "#extensions/eslint/internals/findHelperUses.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import { readOnlyArgument } from "#extensions/eslint/internals/readOnlyArgument.ts";
import { reduceToCall } from "#extensions/eslint/internals/reduceToCall.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import type { Helper, NodeOf } from "#extensions/eslint/types";

type Call = NodeOf<"CallExpression">;

const filter = defineHelper("filter", "array");
const filterMap = defineHelper("filterMap", "array");
const find = defineHelper("find", "array");
const first = defineHelper("first", "array");
const map = defineHelper("map", "array");
const some = defineHelper("some", "array");

const isNotUndefined = defineHelper("isNotUndefined", "guard");

const filledTests: ReadonlySet<string> = new Set(["> 0", "!== 0", ">= 1"]);

const emptyTests: ReadonlySet<string> = new Set(["=== 0", "< 1"]);

/**
 * The rule reporting a list built whole to read one answer, or to build another.
 */
export const noWastedList: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use the helper giving an answer without building a list for it.",
    },
    hasSuggestions: true,
    messages: {
      wasted: "Use `{{helper}}` of `{{entry}}` instead of building a list only to read it.",
      find: "Replace with `{{helper}}` from `{{entry}}`, which stops at the first match, takes only an array and reads its holes as `undefined`.",
      some: "Replace with `{{helper}}` from `{{entry}}`, which stops at the first match, takes only an array and gives `undefined` for a nullish one.",
      filterMap: "Replace with `{{helper}}` from `{{entry}}`, which goes over the items once.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    const filters = findHelperCalls(sourceCode, filter);
    const firsts = findHelperCalls(sourceCode, first);
    const maps = findHelperCalls(sourceCode, map);

    const guards = new Set<object>(
      findHelperUses(sourceCode, readHelper(isNotUndefined)).map(
        ({ node }) => node,
      ),
    );

    const reduced = new Set<object>();

    function report(
      node: Rule.Node,
      call: Call,
      helper: Helper,
      before = "",
    ): void {
      reduced.add(call);

      reportHelper(context, {
        node,
        helper,
        messageId: "wasted",
        offerId: helper.helper,
        isDropIn: false,
        write: (name) => {
          return reduceToCall(sourceCode, node, call, call, name, before);
        },
      });
    }

    return {
      CallExpression(node) {
        if (firsts.has(node)) {
          const list = readOnlyArgument(node);

          if (list?.type === "CallExpression" && filters.has(list)) {
            report(node, list, find);
          }
        }

        if (!filters.has(node) || reduced.has(node)) {
          return;
        }

        const [list, guard, ...others] = node.arguments;

        const isMapped = (
          list?.type === "CallExpression" &&
          maps.has(list) &&
          list.arguments.length === 2 &&
          list.arguments.every(({ type }) => type !== "SpreadElement")
        );

        if (
          isMapped &&
          guard !== undefined &&
          guards.has(guard) &&
          others.length === 0
        ) {
          report(node, list as Call, filterMap);
        }
      },
      BinaryExpression(node) {
        const { left, operator, right } = node;

        if (
          left.type !== "MemberExpression" ||
          left.optional ||
          !filters.has(left.object) ||
          getPropertyName(left, sourceCode.getScope(node)) !== "length" ||
          right.type !== "Literal"
        ) {
          return;
        }

        const test = `${operator} ${String(right.value)}`;
        const isEmptyTest = emptyTests.has(test);

        if (isEmptyTest || filledTests.has(test)) {
          report(node, left.object as Call, some, isEmptyTest ? "!" : "");
        }
      },
    };
  },
};

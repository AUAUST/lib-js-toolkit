import { getPropertyName } from "@eslint-community/eslint-utils";
import type { Rule } from "eslint";

import { defineHelper } from "#extensions/eslint/internals/defineHelper.ts";
import { findHelperCalls } from "#extensions/eslint/internals/findHelperCalls.ts";
import { isCalledAsMethod } from "#extensions/eslint/internals/isCalledAsMethod.ts";
import { isTarget } from "#extensions/eslint/internals/isTarget.ts";
import { reduceToCall } from "#extensions/eslint/internals/reduceToCall.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import { reportUses } from "#extensions/eslint/internals/reportUses.ts";
import { rewriteWithHelper } from "#extensions/eslint/internals/rewriteWithHelper.ts";
import type { Helper, NodeOf, ReplacedUse } from "#extensions/eslint/types";

type Call = NodeOf<"CallExpression">;

type Expression = Call["arguments"][number];

type Calls = ReadonlySet<object>;

/**
 * A composition reducing to one of the calls it holds, once that call is made to
 * `single`: `kept` is the operand holding it, the rest of `node` goes.
 */
interface Composition {
  readonly node: Rule.Node;
  readonly kept: Expression;
  readonly call: Expression;
  readonly single: Helper;
  readonly messageId: "container" | "filled" | "value";
}

const attempt = defineHelper("attempt", "function");
const call = defineHelper("call", "function");
const empty = defineHelper("empty", "general");
const filled = defineHelper("filled", "general");
const isCallable = defineHelper("isCallable", "function");
const isContainer = defineHelper("isContainer", "guard");
const isFunction = defineHelper("isFunction", "function");
const isObject = defineHelper("isObject", "object");
const tryCall = defineHelper("tryCall", "function");
const value = defineHelper("value", "general");

/**
 * Reads the name of the variable `node` passes alone to one of `calls`,
 * `undefined` when it is anything else.
 */
function readSubject(calls: Calls, node: Expression): string | undefined {
  if (node.type !== "CallExpression" || !calls.has(node)) {
    return;
  }

  const [subject, ...others] = node.arguments;

  return subject?.type === "Identifier" && others.length === 0
    ? subject.name
    : undefined;
}

/**
 * Tells whether `first` and `second`, calls of each set, pass the same variable.
 */
function shareSubject(
  [firstCalls, first]: readonly [Calls, Expression],
  [secondCalls, second]: readonly [Calls, Expression],
): boolean {
  const subject = readSubject(firstCalls, first);

  return subject !== undefined && subject === readSubject(secondCalls, second);
}

/**
 * Finds the operand evaluated last in a chain of `||`.
 */
function findLastAlternative(node: Expression): Expression {
  return node.type === "LogicalExpression" && node.operator === "||"
    ? findLastAlternative(node.right)
    : node;
}

/**
 * The rule reporting helpers combined into what a single helper names.
 */
export const noVerboseComposition: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use the helper naming a composition of others.",
    },
    fixable: "code",
    hasSuggestions: true,
    messages: {
      composition: "Use `{{helper}}` of `{{entry}}`, which names this composition.",
      single: "Replace with `{{helper}}` from `{{entry}}`.",
      container: "Replace with `{{helper}}` from `{{entry}}`, which narrows to `object`, functions included.",
      value: "Replace with `{{helper}}` from `{{entry}}`, which passes on the receiver it is called with.",
      filled: "Replace with `{{helper}}` from `{{entry}}`, which narrows the other branch differently.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    const attempts = findHelperCalls(sourceCode, attempt);
    const calls = findHelperCalls(sourceCode, call);
    const emptyTests = findHelperCalls(sourceCode, empty);
    const callableTests = findHelperCalls(sourceCode, isCallable);
    const functionTests = findHelperCalls(sourceCode, isFunction);
    const objectTests = findHelperCalls(sourceCode, isObject);

    const results: ReplacedUse[] = [];

    function report(composition: Composition): void {
      const { node, kept, single, messageId } = composition;

      reportHelper(context, {
        node,
        helper: single,
        messageId: "composition",
        offerId: messageId,
        isDropIn: false,
        write(name) {
          return reduceToCall(
            sourceCode,
            node,
            kept as Rule.Node,
            composition.call as Call,
            name,
          );
        },
      });
    }

    return {
      "MemberExpression"(node) {
        const { object } = node;

        if (
          object.type !== "CallExpression" ||
          !attempts.has(object) ||
          node.optional ||
          getPropertyName(node, sourceCode.getScope(node)) !== "result" ||
          isTarget(node)
        ) {
          return;
        }

        const kept = object as Call;

        results.push({
          node,
          isDropIn: !isCalledAsMethod(node),
          rewrite: rewriteWithHelper(sourceCode, node, tryCall, (name) => {
            return reduceToCall(sourceCode, node, kept, kept, name);
          }),
        });
      },
      "LogicalExpression"(node) {
        const { left, operator, right } = node;
        const last = findLastAlternative(left);

        const isTested = (
          operator === "||" &&
          (shareSubject([objectTests, last], [functionTests, right]) ||
            shareSubject([functionTests, last], [objectTests, right]))
        );

        if (isTested) {
          report({
            node,
            kept: left,
            call: last,
            single: isContainer,
            messageId: "container",
          });
        }
      },
      "ConditionalExpression"(node) {
        const { test, consequent, alternate } = node;

        const isResolved = (
          shareSubject([callableTests, test], [calls, consequent]) &&
          alternate.type === "Identifier" &&
          alternate.name === readSubject(callableTests, test)
        );

        if (isResolved) {
          report({
            node,
            kept: test,
            call: test,
            single: value,
            messageId: "value",
          });
        }
      },
      "UnaryExpression"(node) {
        const { argument, operator } = node;

        if (operator === "!" && emptyTests.has(argument)) {
          report({
            node,
            kept: argument,
            call: argument,
            single: filled,
            messageId: "filled",
          });
        }
      },
      "Program:exit"() {
        reportUses(context, results, {
          messageId: "composition",
          offerId: "single",
          data: { ...tryCall },
        });
      },
    };
  },
};

import type { Rule, SourceCode } from "eslint";

import { readGlobalPath } from "#extensions/eslint/internals/readGlobalPath.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { replaceWithHelper } from "#extensions/eslint/internals/replaceWithHelper.ts";
import { reportReplacement } from "#extensions/eslint/internals/reportReplacement.ts";
import { attempt } from "#modules/function/utils/attempt.ts";
import { toTimerDelay } from "#modules/internal/utils/toTimerDelay.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";
import type { Helper, NodeOf } from "#extensions/eslint/types";

type Promised = NodeOf<"NewExpression">;

type Argument = Promised["arguments"][number];

type Executor = Argument &
  NodeOf<"ArrowFunctionExpression" | "FunctionExpression">;

const sleep: Helper = {
  helper: "sleep",
  entry: `${__NAME__}/async`,
};

/**
 * Tells whether calling `node` only runs the body of a function written there.
 */
function isPlainFunction(node: Argument | undefined): node is Executor {
  return (
    (node?.type === "ArrowFunctionExpression" ||
      node?.type === "FunctionExpression") &&
    node.async !== true &&
    node.generator !== true &&
    node.params.every(({ type }) => type === "Identifier")
  );
}

function readExecutor({ arguments: values }: Promised): Executor | undefined {
  const [executor, ...others] = values;

  return others.length === 0 && isPlainFunction(executor)
    ? executor
    : undefined;
}

/**
 * Reads the only expression a function evaluates, `undefined` when it does more.
 */
function readOnlyExpression({ body }: Executor): Rule.Node | undefined {
  if (body.type !== "BlockStatement") {
    return body as Rule.Node;
  }

  const [statement, ...others] = body.body;

  return statement?.type === "ExpressionStatement" && others.length === 0
    ? (statement.expression as Rule.Node)
    : undefined;
}

/**
 * Reads what a timer calls without arguments: `callback`, or the function
 * it only wraps.
 */
function readCalled(callback: Argument | undefined): Argument | undefined {
  if (!isPlainFunction(callback)) {
    return callback;
  }

  const call = readOnlyExpression(callback);

  return call?.type === "CallExpression" && call.arguments.length === 0
    ? (call.callee as Argument)
    : undefined;
}

/**
 * Reads the arguments of the `setTimeout` a promise only waits for, `undefined`
 * when its executor does anything else, as using another of its parameters.
 */
function readTimer(
  sourceCode: SourceCode,
  node: Promised,
): { delay: Rule.Node | undefined } | undefined {
  const executor = readExecutor(node);
  const call = executor && readOnlyExpression(executor);

  if (
    call?.type !== "CallExpression" ||
    readGlobalPath(call.callee as Rule.Node, sourceCode.getScope(call)) !==
      "setTimeout"
  ) {
    return;
  }

  const [callback, delay, ...others] = call.arguments;

  const [reference, ...otherReferences] = sourceCode
    .getDeclaredVariables(executor as Executor)
    .flatMap(({ references }) => references);

  const isAlone = (
    others.length === 0 &&
    delay?.type !== "SpreadElement" &&
    otherReferences.length === 0 &&
    reference !== undefined &&
    reference.identifier === readCalled(callback) &&
    executor?.params[0]?.type === "Identifier" &&
    reference.resolved?.identifiers.includes(executor.params[0]) === true
  );

  return isAlone ? { delay: delay as Rule.Node | undefined } : undefined;
}

function isAccepted(delay: Rule.Node | undefined): boolean {
  return (
    delay?.type === "Literal" &&
    isNumber(delay.value) &&
    attempt(toTimerDelay, delay.value).success
  );
}

/**
 * The rule reporting a promise that only waits for `setTimeout`, which
 * `sleep` names.
 */
export const preferSleep: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use `sleep` instead of `setTimeout` alone in a new promise.",
    },
    fixable: "code",
    hasSuggestions: true,
    messages: {
      timer: "Use `{{helper}}` of `{{entry}}` instead of `setTimeout` in a new promise.",
      sleep: "Replace with `{{helper}}` from `{{entry}}`, which throws on a negative or too long delay.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    return {
      NewExpression(node) {
        const path = readGlobalPath(
          node.callee as Rule.Node,
          sourceCode.getScope(node),
        );

        const timer = path === "Promise"
          ? readTimer(sourceCode, node)
          : undefined;

        if (timer === undefined) {
          return;
        }

        const { delay } = timer;

        const replacement = replaceWithHelper(
          sourceCode,
          node,
          sleep,
          (name) => {
            return delay
              ? replaceAround(
                  sourceCode,
                  sourceCode.getRange(node),
                  delay,
                  `${name}(`,
                  ")",
                )
              : [{ range: sourceCode.getRange(node), text: `${name}(0)` }];
          },
        );

        const typeArguments = readTypeArguments(sourceCode, node);

        const isDropIn = (
          isAccepted(delay) &&
          (typeArguments === undefined || typeArguments === "<void>")
        );

        const data = { ...sleep };

        reportReplacement(
          context,
          {
            node,
            messageId: "timer",
            data,
          },
          replacement
            ? [
                {
                  ...replacement,
                  isDropIn,
                  messageId: "sleep",
                  data,
                },
              ]
            : [],
        );
      },
    };
  },
};

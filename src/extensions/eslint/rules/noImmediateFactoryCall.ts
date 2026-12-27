import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { findHelperCalls } from "#extensions/eslint/internals/findHelperCalls.ts";
import { isDelimited } from "#extensions/eslint/internals/isDelimited.ts";
import { isOperand } from "#extensions/eslint/internals/isOperand.ts";
import { readOnlyArgument } from "#extensions/eslint/internals/readOnlyArgument.ts";
import { readOuterRange } from "#extensions/eslint/internals/readOuterRange.ts";
import { readSpan } from "#extensions/eslint/internals/readSpan.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { reduceToCall } from "#extensions/eslint/internals/reduceToCall.ts";
import { replaceCode } from "#extensions/eslint/internals/replaceCode.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import { reportReplacement } from "#extensions/eslint/internals/reportReplacement.ts";
import { rewriteCode } from "#extensions/eslint/internals/rewriteCode.ts";
import { isEmptyArray } from "#modules/array/guards/isEmptyArray.ts";
import type { Edit, Helper, NodeOf } from "#extensions/eslint/types";

type Call = NodeOf<"CallExpression">;

type Part = string | Edit["range"];

function definePredicate(helper: string): Helper {
  return { helper, entry: `${__NAME__}/predicate` };
}

const thrower: Helper = {
  helper: "thrower",
  entry: `${__NAME__}/function`,
};

const fail: Helper = {
  helper: "fail",
  entry: `${__NAME__}/function`,
};

const isBetween: Helper = {
  helper: "isBetween",
  entry: `${__NAME__}/number`,
};

const between = definePredicate("between");
const negate = definePredicate("negate");

const comparisons: readonly (readonly [helper: Helper, operator: string])[] = [
  [definePredicate("greaterThan"), ">"],
  [definePredicate("greaterThanOrEqual"), ">="],
  [definePredicate("instanceOf"), "instanceof"],
  [definePredicate("lessThan"), "<"],
  [definePredicate("lessThanOrEqual"), "<="],
];

/**
 * Tells whether `node` is a name or a plain member under one, which `new` or a
 * call takes without parentheses.
 */
function isPath(node: Rule.Node): boolean {
  return node.type === "MemberExpression"
    ? !node.optional && isPath(node.object as Rule.Node)
    : node.type === "Identifier";
}

/**
 * Writes `node` as it stands, between parentheses unless it `isBare`.
 */
function writeOperand(
  sourceCode: SourceCode,
  node: Rule.Node,
  isBare: boolean,
): readonly Part[] {
  const range = readOuterRange(sourceCode, node);

  return isBare || isParenthesized(node, sourceCode)
    ? [range]
    : ["(", range, ")"];
}

/**
 * Tells whether `node` stands beside an operator without parentheses, wherever
 * the operation does.
 */
function isBareOperand(sourceCode: SourceCode, node: Rule.Node): boolean {
  return (
    isOperand(node) &&
    !/^(?:\{|(?:class|function)\b)/u.test(sourceCode.getText(node))
  );
}

/**
 * Reports `node` with `syntax`, written as `parts`, offered in its place.
 */
function reportSyntax(
  context: Rule.RuleContext,
  node: Rule.Node,
  syntax: string,
  messageId: string,
  parts: readonly Part[],
  isDropIn = false,
): void {
  const { sourceCode } = context;

  const data = { syntax };

  reportReplacement(
    context,
    {
      node,
      messageId: "syntax",
      data,
    },
    [
      {
        ...replaceCode(sourceCode, [rewriteCode(sourceCode, node, parts)]),
        isDropIn,
        messageId,
        data,
      },
    ],
  );
}

/**
 * Reports `node` with an operation offered in its place.
 */
function reportOperation(
  context: Rule.RuleContext,
  node: Rule.Node,
  syntax: string,
  messageId: string,
  parts: readonly Part[],
): void {
  const { sourceCode } = context;

  reportSyntax(
    context,
    node,
    syntax,
    messageId,
    isDelimited(sourceCode, node) ? parts : ["(", ...parts, ")"],
  );
}

/**
 * Offers a statement where one can stand, an expression elsewhere.
 */
function checkThrower(
  context: Rule.RuleContext,
  node: Call,
  factory: Call,
): void {
  const { sourceCode } = context;

  const [thrown, ...args] = factory.arguments;

  if (thrown === undefined) {
    return;
  }

  const isStatement = (
    node.parent.type === "ExpressionStatement" &&
    !isParenthesized(node, sourceCode)
  );

  if (isStatement && thrown.type !== "SpreadElement") {
    const errorClass = thrown as Rule.Node;

    reportSyntax(
      context,
      node,
      "throw",
      "throw",
      [
        "throw new ",
        ...writeOperand(sourceCode, errorClass, isPath(errorClass)),
        "(",
        readSpan(sourceCode, args),
        ")",
      ],
      isEmptyArray(node.arguments) &&
        readTypeArguments(sourceCode, factory) === undefined,
    );

    return;
  }

  reportHelper(context, {
    node,
    helper: fail,
    messageId: "helper",
    offerId: "fail",
    isDropIn: false,
    write: (name) => {
      return reduceToCall(sourceCode, node, factory, factory, name);
    },
  });
}

/**
 * Reports a test between bounds made for one value.
 */
function checkBetween(
  context: Rule.RuleContext,
  node: Call,
  factory: Call,
): void {
  const { sourceCode } = context;

  const value = readOnlyArgument(node);
  const { arguments: bounds } = factory;

  if (
    value === undefined ||
    bounds.length !== 2 ||
    bounds.some(({ type }) => type === "SpreadElement")
  ) {
    return;
  }

  reportHelper(context, {
    node,
    helper: isBetween,
    messageId: "helper",
    offerId: "isBetween",
    isDropIn: false,
    write(name) {
      return [
        rewriteCode(sourceCode, node, [
          `${name}(`,
          readOuterRange(sourceCode, value),
          ", ",
          readSpan(sourceCode, bounds),
          ")",
        ]),
      ];
    },
  });
}

/**
 * Reports a negated function made for one call.
 */
function checkNegation(
  context: Rule.RuleContext,
  node: Call,
  factory: Call,
): void {
  const { sourceCode } = context;

  const negated = readOnlyArgument(factory);

  if (negated !== undefined) {
    reportOperation(context, node, "!", "negation", [
      "!",
      ...writeOperand(sourceCode, negated, isPath(negated)),
      "(",
      readSpan(sourceCode, node.arguments),
      ")",
    ]);
  }
}

/**
 * Reports a comparison made for one value.
 */
function checkComparison(
  context: Rule.RuleContext,
  node: Call,
  factory: Call,
  operator: string,
): void {
  const { sourceCode } = context;

  const value = readOnlyArgument(node);
  const operand = readOnlyArgument(factory);

  if (value !== undefined && operand !== undefined) {
    reportOperation(context, node, operator, "operator", [
      ...writeOperand(sourceCode, value, isBareOperand(sourceCode, value)),
      ` ${operator} `,
      ...writeOperand(sourceCode, operand, isBareOperand(sourceCode, operand)),
    ]);
  }
}

/**
 * The rule reporting a function made by a helper and called where it is made.
 */
export const noImmediateFactoryCall: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use the direct form instead of making a function only to call it.",
    },
    fixable: "code",
    hasSuggestions: true,
    messages: {
      helper: "Use `{{helper}}` of `{{entry}}` instead of making a function only to call it.",
      syntax: "Use `{{syntax}}` instead of making a function only to call it.",
      throw: "Replace with `throw`, which evaluates no argument of the call.",
      fail: "Replace with `{{helper}}` from `{{entry}}`, which reads a string in place of a class as a message.",
      isBetween: "Replace with `{{helper}}` from `{{entry}}`, which evaluates the value before the bounds.",
      operator: "Replace with `{{syntax}}`, which evaluates the value first.",
      negation: "Replace with `!`, which calls the function itself.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    const throwers = findHelperCalls(sourceCode, thrower);
    const betweens = findHelperCalls(sourceCode, between);
    const negations = findHelperCalls(sourceCode, negate);

    const operators = new Map(
      comparisons.flatMap(([helper, operator]) => {
        return [...findHelperCalls(sourceCode, helper)].map((call) => {
          return [call, operator] as const;
        });
      }),
    );

    return {
      CallExpression(node) {
        if (node.optional || node.callee.type !== "CallExpression") {
          return;
        }

        const factory = node.callee as Call;
        const operator = operators.get(factory);

        if (throwers.has(factory)) {
          checkThrower(context, node, factory);
        } else if (betweens.has(factory)) {
          checkBetween(context, node, factory);
        } else if (negations.has(factory)) {
          checkNegation(context, node, factory);
        } else if (operator !== undefined) {
          checkComparison(context, node, factory, operator);
        }
      },
    };
  },
};

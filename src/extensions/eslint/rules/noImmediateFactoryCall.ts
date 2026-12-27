import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { defineHelper } from "#extensions/eslint/internals/defineHelper.ts";
import { findHelperCalls } from "#extensions/eslint/internals/findHelperCalls.ts";
import { isDelimited } from "#extensions/eslint/internals/isDelimited.ts";
import { isOperand } from "#extensions/eslint/internals/isOperand.ts";
import { readOnlyArgument } from "#extensions/eslint/internals/readOnlyArgument.ts";
import { readOuterRange } from "#extensions/eslint/internals/readOuterRange.ts";
import { readSpan } from "#extensions/eslint/internals/readSpan.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { reduceToCall } from "#extensions/eslint/internals/reduceToCall.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { replaceCode } from "#extensions/eslint/internals/replaceCode.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import { reportReplacement } from "#extensions/eslint/internals/reportReplacement.ts";
import { reportUses } from "#extensions/eslint/internals/reportUses.ts";
import { rewriteCode } from "#extensions/eslint/internals/rewriteCode.ts";
import { isEmptyArray } from "#modules/array/guards/isEmptyArray.ts";
import type {
  Edit,
  Helper,
  NodeOf,
  ReplacedUse,
} from "#extensions/eslint/types";

type Call = NodeOf<"CallExpression">;

type Part = string | Edit["range"];

const thrower = defineHelper("thrower", "function");

const fail = defineHelper("fail", "function");

const isBetween = defineHelper("isBetween", "number");

const between = defineHelper("between", "predicate");
const negate = defineHelper("negate", "predicate");

const comparisons: readonly (readonly [helper: Helper, operator: string])[] = [
  [defineHelper("greaterThan", "predicate"), ">"],
  [defineHelper("greaterThanOrEqual", "predicate"), ">="],
  [defineHelper("instanceOf", "predicate"), "instanceof"],
  [defineHelper("lessThan", "predicate"), "<"],
  [defineHelper("lessThanOrEqual", "predicate"), "<="],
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
        ...replaceCode(sourceCode, [
          { edits: [rewriteCode(sourceCode, node, parts)] },
        ]),
        isDropIn: false,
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
 * Reads a call standing as a statement with the statement replacing it,
 * `undefined` for an expression or where the class of the error is unknown.
 */
function readThrow(
  sourceCode: SourceCode,
  node: Call,
  factory: Call,
): ReplacedUse | undefined {
  const [thrown, ...args] = factory.arguments;

  if (
    thrown === undefined ||
    thrown.type === "SpreadElement" ||
    node.parent.type !== "ExpressionStatement" ||
    isParenthesized(node, sourceCode)
  ) {
    return;
  }

  const errorClass = thrown as Rule.Node;
  const [start, end] = sourceCode.getRange(node);
  const span = isEmptyArray(args) ? [end, end] : readSpan(sourceCode, args);
  const [argsStart, argsEnd] = span;

  const isBare = isPath(errorClass) || isParenthesized(errorClass, sourceCode);

  return {
    node,
    isDropIn: (
      isEmptyArray(node.arguments) &&
      readTypeArguments(sourceCode, factory) === undefined
    ),
    rewrite: {
      edits: [
        ...replaceAround(
          sourceCode,
          [start, argsStart],
          errorClass,
          isBare ? "throw new " : "throw new (",
          isBare ? "(" : ")(",
        ),
        { range: [argsEnd, end], text: ")" },
      ],
    },
  };
}

/**
 * Reports a call standing as an expression, `fail` offered in its place.
 */
function checkThrower(
  context: Rule.RuleContext,
  node: Call,
  factory: Call,
): void {
  if (isEmptyArray(factory.arguments)) {
    return;
  }

  reportHelper(context, {
    node,
    helper: fail,
    messageId: "helper",
    offerId: "fail",
    isDropIn: false,
    write: (name) => {
      return reduceToCall(context.sourceCode, node, factory, factory, name);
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
      fail: "Replace with `{{helper}}` from `{{entry}}`, which evaluates no argument of the second call and reads a string in place of a class as a message.",
      isBetween: "Replace with `{{helper}}` from `{{entry}}`, which evaluates the value before the bounds.",
      operator: "Replace with `{{syntax}}`, which evaluates the value first.",
      negation: "Replace with `!`, which calls the function itself, a method on its object.",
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

    const throws: ReplacedUse[] = [];

    return {
      "CallExpression"(node) {
        if (node.optional || node.callee.type !== "CallExpression") {
          return;
        }

        const factory = node.callee as Call;
        const operator = operators.get(factory);

        if (throwers.has(factory)) {
          const use = readThrow(sourceCode, node, factory);

          if (use) {
            throws.push(use);
          } else {
            checkThrower(context, node, factory);
          }
        } else if (betweens.has(factory)) {
          checkBetween(context, node, factory);
        } else if (negations.has(factory)) {
          checkNegation(context, node, factory);
        } else if (operator !== undefined) {
          checkComparison(context, node, factory, operator);
        }
      },
      "Program:exit"() {
        reportUses(context, throws, {
          messageId: "syntax",
          offerId: "throw",
          data: { syntax: "throw" },
        });
      },
    };
  },
};

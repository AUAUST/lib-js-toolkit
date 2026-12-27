import { isOpeningParenToken } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import type { Edit, NodeOf } from "#extensions/eslint/types";

/**
 * Replaces a call of the method `callee` by one of the helper `name`, taking
 * the method's object before the arguments, which stay as written unless
 * `dropsArguments`.
 */
export function replaceMethodCall(
  sourceCode: SourceCode,
  call: NodeOf<"CallExpression">,
  callee: NodeOf<"MemberExpression">,
  name: string,
  dropsArguments: boolean,
): readonly Edit[] {
  const { text } = sourceCode;

  const last = "typeArguments" in call && call.typeArguments != null
    ? (call.typeArguments as Rule.Node)
    : callee;

  const opening = sourceCode.getTokenAfter(last, isOpeningParenToken);

  const [start, callEnd] = sourceCode.getRange(call);

  if (dropsArguments) {
    return replaceAround(
      sourceCode,
      [start, callEnd],
      callee.object as Rule.Node,
      `${name}(`,
      ")",
    );
  }

  const [, end] = opening?.range ?? sourceCode.getRange(callee);

  const separator = /^\s/u.test(text.slice(end)) ? "," : ", ";

  return replaceAround(
    sourceCode,
    [start, end],
    callee.object as Rule.Node,
    `${name}(`,
    call.arguments.length === 0 ? "" : separator,
  );
}

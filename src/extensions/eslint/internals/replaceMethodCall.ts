import { isOpeningParenToken } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import type { Edit, NodeOf } from "#extensions/eslint/types";

/**
 * Replaces a call of the method `callee` by one of the helper `name`, taking the
 * method's object before the arguments, which stay as written.
 */
export function replaceMethodCall(
  sourceCode: SourceCode,
  call: NodeOf<"CallExpression">,
  callee: NodeOf<"MemberExpression">,
  name: string,
): readonly Edit[] {
  const { text } = sourceCode;

  const last = "typeArguments" in call && call.typeArguments != null
    ? (call.typeArguments as Rule.Node)
    : callee;

  const opening = sourceCode.getTokenAfter(last, isOpeningParenToken);

  const [start] = sourceCode.getRange(call);
  const [, end] = opening?.range ?? sourceCode.getRange(callee);

  const isGlued = /[$\p{ID_Continue}]$/u.test(text.slice(0, start));

  const separator = /^\s/u.test(text.slice(end)) ? "," : ", ";

  return replaceAround(
    sourceCode,
    [start, end],
    callee.object as Rule.Node,
    `${isGlued ? " " : ""}${name}(`,
    call.arguments.length === 0 ? "" : separator,
  );
}

import { hasSideEffect } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { defineNativeRule } from "#extensions/eslint/internals/defineNativeRule.ts";
import { fitsMethodCall } from "#extensions/eslint/internals/fitsMethodCall.ts";
import { isCondition } from "#extensions/eslint/internals/isCondition.ts";
import { isPlainType } from "#extensions/eslint/internals/isPlainType.ts";
import { isShortCircuited } from "#extensions/eslint/internals/isShortCircuited.ts";
import { isSurelyPresent } from "#extensions/eslint/internals/isSurelyPresent.ts";
import { isTypeAssertedNonNull } from "#extensions/eslint/internals/isTypeAssertedNonNull.ts";
import { isTypedByContext } from "#extensions/eslint/internals/isTypedByContext.ts";
import { narrowsObject } from "#extensions/eslint/internals/narrowsObject.ts";
import { passesTypeGuard } from "#extensions/eslint/internals/passesTypeGuard.ts";
import { readMethodPath } from "#extensions/eslint/internals/readMethodPath.ts";
import { readType } from "#extensions/eslint/internals/readType.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { readTypeServices } from "#extensions/eslint/internals/readTypeServices.ts";
import { replaceMethodCall } from "#extensions/eslint/internals/replaceMethodCall.ts";
import { requireTypes } from "#extensions/eslint/internals/requireTypes.ts";
import { isNonEmptyArray } from "#modules/array/guards/isNonEmptyArray.ts";
import { isNumber } from "#modules/number/guards/isNumber.ts";
import type { Edit, Native, NodeOf, Relation } from "#extensions/eslint/types";

type Call = NodeOf<"CallExpression">;

/**
 * Finds the end of `link`, a call, when the chain it stands in goes on
 * reading its result.
 */
function findContinuation(link: Rule.Node): Rule.Node | undefined {
  const { parent } = link;

  if (parent !== null && isTypeAssertedNonNull(parent)) {
    return findContinuation(parent);
  }

  const isContinued = (
    (parent?.type === "MemberExpression" && parent.object === link) ||
    (parent?.type === "CallExpression" && parent.callee === link)
  );

  return isContinued ? link : undefined;
}

/**
 * Makes the link after `node` optional, unless it is.
 */
function guardLink(sourceCode: SourceCode, node: Rule.Node): readonly Edit[] {
  const next = sourceCode.getTokenAfter(node);

  if (next === null || next.value === "?.") {
    return [];
  }

  const [start, end] = next.range;

  return [{ range: [start, next.value === "." ? end : start], text: "?." }];
}

/**
 * Tells whether no argument of `call` does or reads anything, which a helper
 * would have it do for a nullish object too.
 */
function hasInertArguments(
  sourceCode: SourceCode,
  { arguments: values }: Call,
): boolean {
  return values.every((value) => {
    return !hasSideEffect(value, sourceCode, { considerGetters: true });
  });
}

/**
 * Writes the arguments of a call as a tag does, empty unless all are
 * literal numbers.
 */
function readLiteralArguments({ arguments: values }: Call): string {
  const written = values.map((value) => {
    const isNegative = (
      value.type === "UnaryExpression" && value.operator === "-"
    );

    const literal = isNegative ? value.argument : value;

    return literal.type === "Literal" && isNumber(literal.value)
      ? `${isNegative ? "-" : ""}${literal.value}`
      : undefined;
  });

  return isNonEmptyArray(written) && !written.includes(undefined)
    ? `(${written.join(", ")})`
    : "";
}

/**
 * Creates the rule reporting the methods of one global, `natives`, called on
 * what its type says is an instance of it.
 *
 * @pure
 */
export function createMethodRule(natives: readonly Native[]): Rule.RuleModule {
  const rule = defineNativeRule(
    "methods",
    natives,
    ({ sourceCode }, byPath, report) => {
      const services = readTypeServices(sourceCode);

      return {
        CallExpression(node) {
          const call: Call = node;
          const callee = call.callee as Rule.Node;

          if (callee.type !== "MemberExpression") {
            return;
          }

          const path = readMethodPath(sourceCode, services, callee);

          const native = (
            byPath.get(`${path}${readLiteralArguments(call)}`) ??
            byPath.get(path)
          );

          if (native === undefined) {
            return;
          }

          const object = callee.object as Rule.Node;
          const values = native.hasArguments ? [] : call.arguments;
          const isNullable = isShortCircuited(callee);
          const continuation = isNullable ? findContinuation(call) : undefined;

          function keepsTypes({ isRefined }: Relation): boolean {
            const isPlain = (
              object.type !== "ArrayExpression" &&
              isPlainType(
                services.program.getTypeChecker(),
                readType(services, object),
              )
            );

            return (
              (!isRefined || isPlain) &&
              !(
                isCondition(sourceCode, call) &&
                narrowsObject(services, call, isNullable)
              ) &&
              !passesTypeGuard(services, call) &&
              !isTypedByContext(services, call)
            );
          }

          function fits(relation: Relation): boolean {
            return fitsMethodCall(services, values, relation);
          }

          report({
            node: callee,
            native,
            fits,
            isNullable,
            write(name) {
              return [
                ...replaceMethodCall(
                  sourceCode,
                  call,
                  callee,
                  name,
                  native.hasArguments,
                ),
                ...(continuation ? guardLink(sourceCode, continuation) : []),
              ];
            },
            isDropIn(relation) {
              const isEquivalent = isNullable
                ? (
                    relation.relation === "nullsafe" &&
                    callee.optional &&
                    continuation === undefined &&
                    hasInertArguments(sourceCode, call)
                  )
                : (
                    relation.relation === "equal" ||
                    (relation.relation === "nullsafe" &&
                      isSurelyPresent(sourceCode, services, object))
                  );

              return (
                isEquivalent &&
                keepsTypes(relation) &&
                !call.optional &&
                readTypeArguments(sourceCode, call) === undefined &&
                fits(relation)
              );
            },
          });
        },
      };
    },
  );

  return requireTypes(rule);
}

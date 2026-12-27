import type { ParserServicesWithTypeInformation } from "@typescript-eslint/parser";
import type { Rule } from "eslint";

import { findHelperCalls } from "#extensions/eslint/internals/findHelperCalls.ts";
import { readEntry } from "#extensions/eslint/internals/readEntry.ts";
import { readType } from "#extensions/eslint/internals/readType.ts";
import { readTypeServices } from "#extensions/eslint/internals/readTypeServices.ts";
import { reduceToCall } from "#extensions/eslint/internals/reduceToCall.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import { requireTypes } from "#extensions/eslint/internals/requireTypes.ts";
import { keys } from "#modules/object/utils/keys.ts";
import type { Helper, NodeOf } from "#extensions/eslint/types";

type Argument = NodeOf<"CallExpression">["arguments"][number];

type Services = ParserServicesWithTypeInformation;

type TypedNode = Parameters<Services["getSymbolAtLocation"]>[0];

const entry = `${__NAME__}/guard`;

/**
 * Lists the guards having a negated form, as `isString` for `isNotString`,
 * each with that form.
 */
function listNegated(): readonly (readonly [Helper, Helper])[] {
  const names: readonly string[] = keys(readEntry(entry) ?? {});

  return names.flatMap((helper) => {
    const negated = helper.replace(/^is/u, "isNot");

    return negated !== helper && names.includes(negated)
      ? [
          [
            { helper, entry },
            { helper: negated, entry },
          ] as const,
        ]
      : [];
  });
}

/**
 * Tells whether `node` is declared by a type parameter, alone or in a union,
 * which its type where it is read may show as its constraint.
 */
function isGeneric(services: Services, node: Argument): boolean {
  const symbol = services.getSymbolAtLocation(node as TypedNode);

  if (symbol === undefined) {
    return false;
  }

  const type = services.program.getTypeChecker().getTypeOfSymbol(symbol);
  const members = type.isUnion() ? type.types : [type];

  return members.some((member) => member.isTypeParameter());
}

/**
 * Tells whether a negated guard has members to exclude from the type of `node`:
 * a union, `boolean` aside, holding no type parameter.
 */
function isExcludable(services: Services, node: Argument): boolean {
  const type = readType(services, node);

  return (
    type.isUnion() &&
    type !== services.program.getTypeChecker().getBooleanType() &&
    !type.types.some((member) => member.isTypeParameter()) &&
    !isGeneric(services, node)
  );
}

/**
 * The rule reporting a negated guard whose negated form narrows as well.
 */
export const preferNegatedGuard: Rule.RuleModule = /* @__PURE__ */ requireTypes(
  {
    meta: {
      type: "suggestion",
      docs: {
        description: "Use the negated form of a guard instead of negating it.",
      },
      hasSuggestions: true,
      messages: {
        negation: "Use `{{helper}}` of `{{entry}}` instead of negating the guard.",
        negated: "Replace with `{{helper}}` from `{{entry}}`, which narrows by excluding from the union.",
      },
      schema: [],
    },
    create(context) {
      const { sourceCode } = context;
      const services = readTypeServices(sourceCode);

      const negatedByCall = new Map(
        listNegated().flatMap(([guard, negated]) => {
          return [...findHelperCalls(sourceCode, guard)].map((call) => {
            return [call, negated] as const;
          });
        }),
      );

      return {
        UnaryExpression(node) {
          const { argument, operator } = node;
          const helper = negatedByCall.get(argument);

          if (
            operator !== "!" ||
            argument.type !== "CallExpression" ||
            helper === undefined
          ) {
            return;
          }

          const [subject, ...others] = argument.arguments;

          if (
            subject === undefined ||
            subject.type === "SpreadElement" ||
            others.length > 0 ||
            !isExcludable(services, subject)
          ) {
            return;
          }

          const call = argument as NodeOf<"CallExpression">;

          reportHelper(context, {
            node,
            helper,
            messageId: "negation",
            offerId: "negated",
            isDropIn: false,
            write: (name) => reduceToCall(sourceCode, node, call, call, name),
          });
        },
      };
    },
  },
);

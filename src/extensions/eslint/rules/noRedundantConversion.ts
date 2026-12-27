import type { Rule } from "eslint";

import { defineHelper } from "#extensions/eslint/internals/defineHelper.ts";
import { findHelperCalls } from "#extensions/eslint/internals/findHelperCalls.ts";
import { isNewSet } from "#extensions/eslint/internals/isNewSet.ts";
import { readOnlyArgument } from "#extensions/eslint/internals/readOnlyArgument.ts";
import { readOnlySpread } from "#extensions/eslint/internals/readOnlySpread.ts";
import { reduceToCall } from "#extensions/eslint/internals/reduceToCall.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import type { Helper, NodeOf } from "#extensions/eslint/types";

interface Replaced {
  readonly replaced: Helper;
  readonly helper: Helper;
}

interface LazyHelper extends Replaced {
  readonly offerId: "assemble" | "sibling";
}

const from = defineHelper("from", "array");
const toArray = defineHelper("toArray", "array");

const lazyHelpers: readonly LazyHelper[] = [
  ...["difference", "filter", "filterMap", "intersection", "map", "pluck"].map(
    (name) => {
      return {
        replaced: defineHelper(name, "iterable"),
        helper: defineHelper(name, "array"),
        offerId: "sibling",
      } as const;
    },
  ),
  {
    replaced: defineHelper("concat", "iterable"),
    helper: defineHelper("assemble", "array"),
    offerId: "assemble",
  },
];

const changingHelpers: readonly Replaced[] = [
  ["collapse", "toCollapsed"] as const,
  ["deduplicate", "toDeduplicated"] as const,
  ["deduplicateBy", "toDeduplicatedBy"] as const,
  ["reverse", "toReversed"] as const,
  ["shuffle", "toShuffled"] as const,
  ["sort", "toSorted"] as const,
  ["sortBy", "toSortedBy"] as const,
].map(([changing, copying]) => {
  return {
    replaced: defineHelper(changing, "array"),
    helper: defineHelper(copying, "array"),
  };
});

/**
 * The rule reporting a lazy iterable converted into an array, and an array copied
 * to be changed, where a sibling helper gives that array directly.
 */
export const noRedundantConversion: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use the helper giving an array directly instead of converting or copying for another.",
    },
    hasSuggestions: true,
    messages: {
      conversion: "Use `{{helper}}` of `{{entry}}` instead of converting a lazy iterable into an array.",
      copy: "Use `{{helper}}` of `{{entry}}` instead of changing a fresh copy.",
      sibling: "Replace with `{{helper}}` from `{{entry}}`, which goes over all the items at once, refuses a string, returns `undefined` for a nullish input and may skip holes.",
      assemble: "Replace with `{{helper}}` from `{{entry}}`, which goes over all the items at once, refuses a string and skips nullish parts.",
      copying: "Replace with `{{helper}}` from `{{entry}}`, which takes only an iterable, refuses a string and returns `undefined` for a nullish input.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    const arrayCalls = findHelperCalls(sourceCode, toArray);
    const fromCalls = findHelperCalls(sourceCode, from);

    const lazyCalls = new Map(
      lazyHelpers.flatMap((lazy) => {
        return [...findHelperCalls(sourceCode, lazy.replaced)].map((call) => {
          return [call, lazy] as const;
        });
      }),
    );

    const changingCalls = new Map(
      changingHelpers.flatMap(({ replaced, helper }) => {
        return [...findHelperCalls(sourceCode, replaced)].map((call) => {
          return [call, helper] as const;
        });
      }),
    );

    /**
     * Reads what `node` copies into a new array, `undefined` for any other code.
     */
    function readCopied(node: Rule.Node): Rule.Node | undefined {
      if (node.type === "ArrayExpression") {
        return readOnlySpread(node);
      }

      return node.type === "CallExpression" && fromCalls.has(node)
        ? readOnlyArgument(node)
        : undefined;
    }

    function checkConversion(
      node: Rule.Node,
      converted: Rule.Node | undefined,
    ): void {
      const lazy = converted && lazyCalls.get(converted);

      if (converted?.type !== "CallExpression" || lazy === undefined) {
        return;
      }

      reportHelper(context, {
        node,
        helper: lazy.helper,
        messageId: "conversion",
        offerId: lazy.offerId,
        isDropIn: false,
        write(name) {
          return reduceToCall(sourceCode, node, converted, converted, name);
        },
      });
    }

    function checkCopy(node: NodeOf<"CallExpression">, helper: Helper): void {
      const copy = node.arguments[0] as Rule.Node | undefined;
      const copied = copy && readCopied(copy);

      if (
        copy === undefined ||
        copied === undefined ||
        lazyCalls.has(copied) ||
        isNewSet(sourceCode, copied)
      ) {
        return;
      }

      reportHelper(context, {
        node,
        helper,
        messageId: "copy",
        offerId: "copying",
        isDropIn: false,
        write(name) {
          return [
            { range: sourceCode.getRange(node.callee), text: name },
            ...replaceAround(
              sourceCode,
              sourceCode.getRange(copy),
              copied,
              "",
              "",
            ),
          ];
        },
      });
    }

    return {
      ArrayExpression(node) {
        checkConversion(node, readCopied(node));
      },
      CallExpression(node) {
        checkConversion(
          node,
          arrayCalls.has(node) ? readOnlyArgument(node) : readCopied(node),
        );

        const copying = changingCalls.get(node);

        if (copying) {
          checkCopy(node, copying);
        }
      },
    };
  },
};

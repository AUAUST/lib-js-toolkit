import { isParenthesized } from "@eslint-community/eslint-utils";
import type { Rule, SourceCode } from "eslint";

import { defineHelper } from "#extensions/eslint/internals/defineHelper.ts";
import { findUses } from "#extensions/eslint/internals/findUses.ts";
import { isPlace } from "#extensions/eslint/internals/isPlace.ts";
import { isTarget } from "#extensions/eslint/internals/isTarget.ts";
import { listNodes } from "#extensions/eslint/internals/listNodes.ts";
import { replaceAround } from "#extensions/eslint/internals/replaceAround.ts";
import { reportHelper } from "#extensions/eslint/internals/reportHelper.ts";
import { isEmptyArray } from "#modules/array/guards/isEmptyArray.ts";
import type { Edit, NodeOf, Place } from "#extensions/eslint/types";

type Declarator = NodeOf<"VariableDeclarator">;

interface MethodCall {
  readonly map: Rule.Node;
  readonly values: readonly Rule.Node[];
}

/**
 * A variable read from a map with a fallback, in `lookup`.
 */
interface Lookup {
  readonly name: string;
  readonly lookup: Rule.Node;
  readonly map: Place;
  readonly key: Place;
  readonly fallback: Rule.Node;
}

const getOrSet = defineHelper("getOrSet", "maplike");

const interruptions: ReadonlySet<string> = new Set([
  "AwaitExpression",
  "BreakStatement",
  "ContinueStatement",
  "ReturnStatement",
  "ThrowStatement",
  "YieldExpression",
]);

function readMethodCall(
  node: Rule.Node,
  method: "get" | "set",
): MethodCall | undefined {
  if (
    node.type !== "CallExpression" ||
    node.optional ||
    node.callee.type !== "MemberExpression"
  ) {
    return;
  }

  const { computed, object, optional, property } = node.callee;

  const isCalled = (
    !computed &&
    !optional &&
    property.type === "Identifier" &&
    property.name === method
  );

  return isCalled
    ? { map: object as Rule.Node, values: node.arguments as Rule.Node[] }
    : undefined;
}

/**
 * Tells whether anything after its declaration assigns the variable of `node`.
 */
function isReassigned(sourceCode: SourceCode, node: Declarator): boolean {
  return sourceCode.getDeclaredVariables(node).some(({ defs, references }) => {
    return (
      defs.length > 1 ||
      references.some((reference) => {
        return reference.isWrite() && reference.init !== true;
      })
    );
  });
}

function readLookup(
  sourceCode: SourceCode,
  node: Declarator,
): Lookup | undefined {
  const { id, init } = node;

  if (
    id.type !== "Identifier" ||
    init?.type !== "LogicalExpression" ||
    init.operator !== "??" ||
    isReassigned(sourceCode, node)
  ) {
    return;
  }

  const { map, values } = readMethodCall(init.left as Rule.Node, "get") ?? {};
  const [key, ...others] = values ?? [];

  return map && key && isPlace(map) && isPlace(key) && isEmptyArray(others)
    ? {
        name: id.name,
        lookup: init as Rule.Node,
        map,
        key,
        fallback: init.right as Rule.Node,
      }
    : undefined;
}

/**
 * Tells whether `statement` only stores the variable of a lookup back
 * where it was read.
 */
function isStore(
  sourceCode: SourceCode,
  statement: Rule.Node,
  { name, map, key }: Lookup,
): boolean {
  const call = statement.type === "ExpressionStatement"
    ? readMethodCall(statement.expression as Rule.Node, "set")
    : undefined;

  const written = [call?.map, ...(call?.values ?? [])].map((node) => {
    return node && sourceCode.getText(node);
  });

  const expected = [sourceCode.getText(map), sourceCode.getText(key), name];

  return (
    written.length === expected.length &&
    expected.every((text, index) => text === written[index])
  );
}

/**
 * Tells whether running `node` may leave or suspend the block it stands in, what
 * the functions it only defines do aside.
 */
function isInterrupting(sourceCode: SourceCode, node: Rule.Node): boolean {
  const nodes = listNodes(sourceCode, node, ({ type }) => {
    return !type.includes("Function");
  });

  return nodes.some((candidate) => {
    return (
      interruptions.has(candidate.type) ||
      (candidate.type === "ForOfStatement" && candidate.await) ||
      (candidate.type === "VariableDeclaration" &&
        candidate.kind === "await using")
    );
  });
}

/**
 * Lists the statements of the block `node` stands directly in.
 */
function listSiblings({ parent }: Rule.Node): readonly Rule.Node[] {
  return parent?.type === "BlockStatement" ||
    parent?.type === "Program" ||
    parent?.type === "StaticBlock"
    ? (parent.body as Rule.Node[])
    : [];
}

/**
 * Finds the statement storing a lookup back, `undefined` without any and when
 * what runs in between could tell an earlier store.
 */
function findStore(
  sourceCode: SourceCode,
  node: Declarator,
  lookup: Lookup,
): Rule.Node | undefined {
  const declaration = node.parent as NodeOf<"VariableDeclaration">;
  const siblings = listSiblings(declaration);
  const following = siblings.slice(siblings.indexOf(declaration) + 1);

  const position = following.findIndex((statement) => {
    return isStore(sourceCode, statement, lookup);
  });

  const { declarations } = declaration;

  const between = [
    ...(declarations.slice(declarations.indexOf(node) + 1) as Rule.Node[]),
    ...following.slice(0, position),
  ];

  const isRevealing = (
    between.some((statement) => isInterrupting(sourceCode, statement)) ||
    findUses(sourceCode, between, lookup.map).length > 0 ||
    findUses(sourceCode, between, lookup.key).some(isTarget)
  );

  return position === -1 || isRevealing ? undefined : following[position];
}

/**
 * Writes the lookup and its store as one call of `name`.
 */
function writeCall(
  sourceCode: SourceCode,
  { fallback, key, lookup, map }: Lookup,
  store: Rule.Node,
  name: string,
): readonly Edit[] {
  const previous = sourceCode.getTokenBefore(store, { includeComments: true });
  const [storeStart, end] = sourceCode.getRange(store);

  const start = previous && previous.type !== "Line"
    ? sourceCode.getRange(previous)[1]
    : storeStart;

  const isPrimitive = fallback.type === "Literal" && !("regex" in fallback);

  const isBlockLike = (
    sourceCode.getFirstToken(fallback)?.value === "{" &&
    !isParenthesized(fallback, sourceCode)
  );

  const factory = isBlockLike ? "() => (" : "() => ";

  return [
    ...replaceAround(
      sourceCode,
      sourceCode.getRange(lookup),
      fallback,
      `${name}(${sourceCode.getText(map)}, ${sourceCode.getText(key)}, ${isPrimitive ? "" : factory}`,
      isBlockLike ? "))" : ")",
    ),
    { range: [start, end], text: "" },
  ];
}

/**
 * The rule reporting a lookup with a fallback stored back under the same key,
 * which `getOrSet` does at once.
 */
export const preferGetOrSet: Rule.RuleModule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Use `getOrSet` instead of storing back a lookup's fallback.",
    },
    hasSuggestions: true,
    messages: {
      lookup: "Use `{{helper}}` of `{{entry}}` instead of storing the fallback back.",
      getOrSet: "Replace with `{{helper}}` from `{{entry}}`, which keeps a stored `undefined` or `null`.",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    return {
      VariableDeclarator(node) {
        const lookup = readLookup(sourceCode, node);

        if (lookup === undefined) {
          return;
        }

        const store = findStore(sourceCode, node, lookup);

        if (store === undefined) {
          return;
        }

        reportHelper(context, {
          node: lookup.lookup,
          helper: getOrSet,
          messageId: "lookup",
          offerId: "getOrSet",
          isDropIn: false,
          write: isInterrupting(sourceCode, lookup.fallback)
            ? undefined
            : (name) => writeCall(sourceCode, lookup, store, name),
        });
      },
    };
  },
};

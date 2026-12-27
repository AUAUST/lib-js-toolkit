import type { Rule } from "eslint";

import { acceptsCount } from "#extensions/eslint/internals/acceptsCount.ts";
import { defineNativeRule } from "#extensions/eslint/internals/defineNativeRule.ts";
import { readGlobalPath } from "#extensions/eslint/internals/readGlobalPath.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { getPath } from "#modules/object/utils/getPath.ts";
import type { Native, NodeOf, Relation } from "#extensions/eslint/types";

/**
 * Tells whether `node` is written to or deleted rather than read.
 */
function isTarget(node: Rule.Node): boolean {
  const { parent } = node;

  switch (parent?.type) {
    case "AssignmentExpression":
    case "AssignmentPattern": {
      return parent.left === node;
    }

    case "Property": {
      return parent.value === node && parent.parent.type === "ObjectPattern";
    }

    case "UnaryExpression": {
      return parent.operator === "delete";
    }

    case "ArrayPattern":
    case "RestElement":
    case "UpdateExpression":
    case "ForInStatement":
    case "ForOfStatement": {
      return true;
    }

    default: {
      return false;
    }
  }
}

function isCallee(
  node: Rule.Node,
): node is Rule.Node & { parent: NodeOf<"CallExpression"> } {
  const { parent } = node;

  return parent?.type === "CallExpression" && parent.callee === node;
}

/**
 * Tells whether the call of `node` shows arguments the helper takes.
 */
function fitsCall(node: Rule.Node, { signatures }: Relation): boolean {
  return (
    isCallee(node) &&
    signatures.some((signature) => acceptsCount(signature, node.parent))
  );
}

function readNative(path: string): unknown {
  return getPath(globalThis, path.split("."));
}

/**
 * Creates the rule reporting the static natives of one global, `natives`,
 * that helpers cover.
 *
 * @pure
 */
export function createNativeRule(natives: readonly Native[]): Rule.RuleModule {
  return defineNativeRule(
    "natives",
    natives,
    ({ sourceCode }, byPath, report) => {
      function check(node: Rule.Node): void {
        const native = byPath.get(
          readGlobalPath(node, sourceCode.getScope(node)),
        );

        if (
          native === undefined ||
          isTarget(node) ||
          (native.path === native.global && !isCallee(node))
        ) {
          return;
        }

        report({
          node,
          native,
          write: node.type === "Property"
            ? undefined
            : (name) => {
                return [{ range: sourceCode.getRange(node), text: name }];
              },
          isDropIn(relation) {
            return (
              relation.relation === "equal" &&
              readTypeArguments(sourceCode, node.parent) === undefined &&
              (fitsCall(node, relation) ||
                readHelper(relation) === readNative(native.path))
            );
          },
        });
      }

      return {
        "MemberExpression": check,
        "CallExpression > Identifier.callee": check,
        "ObjectPattern > Property": check,
      };
    },
  );
}

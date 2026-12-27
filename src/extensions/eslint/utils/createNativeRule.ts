import type { Rule } from "eslint";

import { acceptsCount } from "#extensions/eslint/internals/acceptsCount.ts";
import { defineNativeRule } from "#extensions/eslint/internals/defineNativeRule.ts";
import { isExistenceTest } from "#extensions/eslint/internals/isExistenceTest.ts";
import { isTarget } from "#extensions/eslint/internals/isTarget.ts";
import { passesLiteral } from "#extensions/eslint/internals/passesLiteral.ts";
import { readGlobalPath } from "#extensions/eslint/internals/readGlobalPath.ts";
import { readHelper } from "#extensions/eslint/internals/readHelper.ts";
import { readTypeArguments } from "#extensions/eslint/internals/readTypeArguments.ts";
import { getPath } from "#modules/object/utils/getPath.ts";
import type { Native, NodeOf, Relation } from "#extensions/eslint/types";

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
    signatures.some((signature) => {
      return acceptsCount(signature, node.parent.arguments);
    })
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
          isExistenceTest(node) ||
          (native.path === native.global && !isCallee(node))
        ) {
          return;
        }

        function fits(relation: Relation): boolean {
          return fitsCall(node, relation);
        }

        report({
          node,
          native,
          fits,
          write: node.type === "Property"
            ? undefined
            : (name) => {
                return [{ range: sourceCode.getRange(node), text: name }];
              },
          isDropIn(relation) {
            return (
              relation.relation === "equal" &&
              !relation.isRefined &&
              !(
                relation.isConst &&
                isCallee(node) &&
                passesLiteral(node.parent)
              ) &&
              readTypeArguments(sourceCode, node.parent) === undefined &&
              (fits(relation) ||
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

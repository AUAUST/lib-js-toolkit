import type { Rule, SourceCode } from "eslint";

import { listNodes } from "#extensions/eslint/internals/listNodes.ts";
import type { Place } from "#extensions/eslint/types";

/**
 * Finds what may use or assign `place` in the code of `nodes`: the place itself,
 * or the object it is a member of, other plain members of that object aside.
 */
export function findUses(
  sourceCode: SourceCode,
  nodes: readonly Rule.Node[],
  place: Place,
): readonly Rule.Node[] {
  const root = place.type === "MemberExpression" ? place.object : place;

  const references = new Set<object>(
    sourceCode.scopeManager.scopes.flatMap(({ references: found }) => {
      return found.map(({ identifier }) => identifier);
    }),
  );

  return nodes
    .flatMap((node) => listNodes(sourceCode, node))
    .filter((node) => {
      return (
        node.type === root.type &&
        sourceCode.getText(node) === sourceCode.getText(root) &&
        (node.type !== "Identifier" || references.has(node))
      );
    })
    .flatMap((node) => {
      const { parent } = node;

      if (
        place.type !== "MemberExpression" ||
        parent?.type !== "MemberExpression" ||
        parent.object !== node
      ) {
        return [node];
      }

      const isOther = (
        !parent.computed &&
        sourceCode.getText(parent.property) !==
          sourceCode.getText(place.property)
      );

      return isOther ? [] : [parent];
    });
}

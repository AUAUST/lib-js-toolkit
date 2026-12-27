import type { Rule } from "eslint";

/**
 * Tells whether `node`, a member of an object, is called with that object as
 * receiver, TypeScript's assertions around it aside.
 */
export function isCalledAsMethod(node: Rule.Node): boolean {
  const { parent } = node;

  switch (parent?.type) {
    case "CallExpression": {
      return parent.callee === node;
    }

    case "TaggedTemplateExpression": {
      return parent.tag === node;
    }

    default: {
      return parent?.type.startsWith("TS") === true && isCalledAsMethod(parent);
    }
  }
}

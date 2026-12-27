import type { NodeOf } from "#extensions/eslint/types/NodeOf.ts";

/**
 * An expression answering the same each time until something assigns it: a
 * variable, a literal, `this`, or a plain member of one.
 */
export type Place = NodeOf<
  "Identifier" | "Literal" | "MemberExpression" | "ThisExpression"
>;

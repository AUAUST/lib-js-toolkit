import type { Rule } from "eslint";

/**
 * A node of the type `Type`, as a rule receives it.
 */
export type NodeOf<Type extends Rule.Node["type"]> = Extract<
  Rule.Node,
  { type: Type }
>;

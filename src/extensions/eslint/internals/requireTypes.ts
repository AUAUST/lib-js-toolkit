import type { Rule } from "eslint";

/**
 * Marks a rule as needing type information, as typescript-eslint does its own.
 *
 * @pure
 */
export function requireTypes(rule: Rule.RuleModule): Rule.RuleModule {
  // @debt ESLint types a rule's `docs` without the `requiresTypeChecking` field typescript-eslint established
  const docs: object = { ...rule.meta?.docs, requiresTypeChecking: true };

  return {
    ...rule,
    meta: { ...rule.meta, docs },
  };
}

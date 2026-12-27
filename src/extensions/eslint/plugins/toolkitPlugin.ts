import type { ESLint, Linter, Rule } from "eslint";

import { createNativeRule } from "#extensions/eslint/utils/createNativeRule.ts";
import { listStaticNatives } from "#extensions/eslint/utils/listStaticNatives.ts";
import { fromEntries } from "#modules/object/utils/fromEntries.ts";
import { toKebabCase } from "#modules/string/utils/toKebabCase.ts";

const nativeRules = [...listStaticNatives()].map(([global, natives]) => {
  return {
    name: `no-native-${toKebabCase(global)}`,
    rule: createNativeRule(natives),
  };
});

/**
 * The ESLint plugin holding code to toolkit's helpers: its `preferences` pack
 * reports native code a helper covers.
 */
export const toolkitPlugin: ESLint.Plugin & {
  readonly configs: {
    readonly preferences: { readonly rules: Linter.RulesRecord };
  };
} = {
  meta: {
    name: __NAME__,
    version: __VERSION__,
    namespace: "toolkit",
  },
  rules: fromEntries(
    nativeRules.map(({ name, rule }): [string, Rule.RuleModule] => {
      return [name, rule];
    }),
  ),
  configs: {
    preferences: {
      rules: fromEntries(
        nativeRules.map(({ name }): [string, Linter.RuleSeverity] => {
          return [`toolkit/${name}`, "error"];
        }),
      ),
    },
  },
};

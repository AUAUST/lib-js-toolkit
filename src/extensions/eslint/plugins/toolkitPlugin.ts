import type { ESLint, Linter, Rule } from "eslint";

import { noRedundantToPromise } from "#extensions/eslint/rules/noRedundantToPromise.ts";
import { preferSleep } from "#extensions/eslint/rules/preferSleep.ts";
import { createNativeRule } from "#extensions/eslint/utils/createNativeRule.ts";
import { listStaticNatives } from "#extensions/eslint/utils/listStaticNatives.ts";
import { fromEntries } from "#modules/object/utils/fromEntries.ts";
import { keys } from "#modules/object/utils/keys.ts";
import { toKebabCase } from "#modules/string/utils/toKebabCase.ts";
import type { HandwrittenRule } from "#extensions/eslint/types";

interface Pack {
  readonly rules: Linter.RulesRecord;
}

const handwrittenRules: Readonly<Record<HandwrittenRule, Rule.RuleModule>> = {
  "no-redundant-to-promise": noRedundantToPromise,
  "prefer-sleep": preferSleep,
};

const nativeRules = fromEntries(
  [...listStaticNatives()].map(([global, natives]) => {
    return [`no-native-${toKebabCase(global)}`, createNativeRule(natives)];
  }),
);

/**
 * Groups rules in a pack reporting each as an error.
 *
 * @pure
 */
function createPack(names: readonly string[]): Pack {
  return {
    rules: fromEntries(
      names.map((name): [string, Linter.RuleSeverity] => {
        return [`toolkit/${name}`, "error"];
      }),
    ),
  };
}

/**
 * The ESLint plugin holding code to toolkit's helpers: its `recommended` pack
 * reports helpers used where they are wasted, `preferences` code a helper covers.
 */
export const toolkitPlugin: ESLint.Plugin & {
  readonly configs: Readonly<Record<"preferences" | "recommended", Pack>>;
} = {
  meta: {
    name: __NAME__,
    version: __VERSION__,
    namespace: "toolkit",
  },
  rules: {
    ...nativeRules,
    ...handwrittenRules,
  },
  configs: {
    recommended: createPack(["no-redundant-to-promise"]),
    preferences: createPack([...keys(nativeRules), "prefer-sleep"]),
  },
};

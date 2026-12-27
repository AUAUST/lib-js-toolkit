import type { ESLint, Linter, Rule } from "eslint";

import { noBareResolver } from "#extensions/eslint/rules/noBareResolver.ts";
import { noImmediateFactoryCall } from "#extensions/eslint/rules/noImmediateFactoryCall.ts";
import { noRedundantConversion } from "#extensions/eslint/rules/noRedundantConversion.ts";
import { noRedundantToPromise } from "#extensions/eslint/rules/noRedundantToPromise.ts";
import { noVerboseComposition } from "#extensions/eslint/rules/noVerboseComposition.ts";
import { noWastedList } from "#extensions/eslint/rules/noWastedList.ts";
import { preferGetOrSet } from "#extensions/eslint/rules/preferGetOrSet.ts";
import { preferIsError } from "#extensions/eslint/rules/preferIsError.ts";
import { preferNegate } from "#extensions/eslint/rules/preferNegate.ts";
import { preferNegatedGuard } from "#extensions/eslint/rules/preferNegatedGuard.ts";
import { preferRootImport } from "#extensions/eslint/rules/preferRootImport.ts";
import { preferSleep } from "#extensions/eslint/rules/preferSleep.ts";
import { preferToDeduplicated } from "#extensions/eslint/rules/preferToDeduplicated.ts";
import { preferTypeGuard } from "#extensions/eslint/rules/preferTypeGuard.ts";
import { createMethodRule } from "#extensions/eslint/utils/createMethodRule.ts";
import { createNativeRule } from "#extensions/eslint/utils/createNativeRule.ts";
import { listNatives } from "#extensions/eslint/utils/listNatives.ts";
import { groupByToMap } from "#modules/array/utils/groupByToMap.ts";
import { partition } from "#modules/array/utils/partition.ts";
import { fromEntries } from "#modules/object/utils/fromEntries.ts";
import { keys } from "#modules/object/utils/keys.ts";
import { toKebabCase } from "#modules/string/utils/toKebabCase.ts";
import type { HandwrittenRule, Native } from "#extensions/eslint/types";

interface Pack {
  readonly rules: Linter.RulesRecord;
}

const handwrittenRules: Readonly<Record<HandwrittenRule, Rule.RuleModule>> = {
  "no-bare-resolver": noBareResolver,
  "no-immediate-factory-call": noImmediateFactoryCall,
  "no-redundant-conversion": noRedundantConversion,
  "no-redundant-to-promise": noRedundantToPromise,
  "no-verbose-composition": noVerboseComposition,
  "no-wasted-list": noWastedList,
  "prefer-get-or-set": preferGetOrSet,
  "prefer-is-error": preferIsError,
  "prefer-negate": preferNegate,
  "prefer-negated-guard": preferNegatedGuard,
  "prefer-root-import": preferRootImport,
  "prefer-sleep": preferSleep,
  "prefer-to-deduplicated": preferToDeduplicated,
  "prefer-type-guard": preferTypeGuard,
};

const [methods, statics] = partition(listNatives(), "isMethod");

/**
 * Creates a rule for each global `natives` belong to, its name ending in `suffix`.
 *
 * @pure
 */
function createRules(
  natives: readonly Native[],
  suffix: string,
  createRule: (natives: readonly Native[]) => Rule.RuleModule,
): Readonly<Record<string, Rule.RuleModule>> {
  return fromEntries(
    [...groupByToMap(natives, "global")].map(([global, members]) => {
      return [`no-native-${toKebabCase(global)}${suffix}`, createRule(members)];
    }),
  );
}

const nativeRules = createRules(statics, "", createNativeRule);
const methodRules = createRules(methods, "-methods", createMethodRule);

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
 * reports helpers used where they are wasted, `preferences` code a helper covers,
 * `preferences-type-checked` what of it only types tell.
 */
export const toolkitPlugin: ESLint.Plugin & {
  readonly configs: Readonly<
    Record<"preferences" | "preferences-type-checked" | "recommended", Pack>
  >;
} = {
  meta: {
    name: __NAME__,
    version: __VERSION__,
    namespace: "toolkit",
  },
  rules: {
    ...nativeRules,
    ...methodRules,
    ...handwrittenRules,
  },
  configs: {
    "recommended": createPack([
      "no-bare-resolver",
      "no-immediate-factory-call",
      "no-redundant-conversion",
      "no-redundant-to-promise",
      "no-verbose-composition",
      "no-wasted-list",
    ]),
    "preferences": createPack([
      ...keys(nativeRules),
      "prefer-get-or-set",
      "prefer-is-error",
      "prefer-negate",
      "prefer-root-import",
      "prefer-sleep",
      "prefer-to-deduplicated",
      "prefer-type-guard",
    ]),
    "preferences-type-checked": createPack([
      ...keys(methodRules),
      "prefer-negated-guard",
    ]),
  },
};

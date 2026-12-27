import type { Linter } from "eslint";

import type { HandwrittenRule } from "#extensions/eslint/types/HandwrittenRule.ts";
import type { relations } from "#extensions/relations/constants";
import type { KebabCased } from "#modules/string/types";

/**
 * The global of a native reached from it without an instance, `never` for
 * an instance method.
 */
type StaticGlobal<
  Native extends string,
> = Native extends `${string}.prototype.${string}`
  ? never
  : Native extends `${infer Global}.${string}`
    ? Global
    : Native;

type InstanceGlobal<
  Native extends string,
> = Native extends `${infer Global}.prototype.${string}` ? Global : never;

/**
 * The rules of toolkit's ESLint plugin with the options each takes.
 */
export type Rules = {
  [Name in HandwrittenRule as `toolkit/${Name}`]?: Linter.RuleEntry<[]>;
} & {
  [
    Native in keyof typeof relations as `toolkit/no-native-${KebabCased<
      StaticGlobal<Native>
    >}`
  ]?: Linter.RuleEntry<[]>;
} & {
  [
    Native in keyof typeof relations as `toolkit/no-native-${KebabCased<
      InstanceGlobal<Native>
    >}-methods`
  ]?: Linter.RuleEntry<[]>;
};

import type { KeyAsString } from "#types/KeyAsString.ts";

export type ObjectKey<Target> = Target extends readonly unknown[] | string
  ? `${number}`
  : Target extends object
    ? KeyAsString<Target>
    : never;

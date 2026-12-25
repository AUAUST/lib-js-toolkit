import type { KeyAsString } from "#types/KeyAsString.ts";

/**
 * A key `Object.keys` gives for `Target`, as a string; symbols are left out.
 */
export type ObjectKey<Target> = Target extends readonly unknown[] | string
  ? `${number}`
  : Target extends object
    ? KeyAsString<Target>
    : never;

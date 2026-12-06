import type { ToRecordKey } from "#types/ToRecordKey.ts";

export type ObjectEntry<Target> = Target extends readonly (infer Value)[]
  ? [`${number}`, Value]
  : Target extends string
    ? [`${number}`, string]
    : Target extends object
      ? [keyof Target] extends [never]
        ? [string, unknown]
        : {
            [Key in keyof Target]-?: Key extends string | number
              ? [ToRecordKey<Key>, Target[Key]]
              : never;
          }[keyof Target]
      : never;

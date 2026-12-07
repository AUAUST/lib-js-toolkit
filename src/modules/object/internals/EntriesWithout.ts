import type { Simplify } from "#types";

type ExcludableKey<Target, Excluded> = {
  [Key in keyof Target]-?: true extends (
    Excluded extends Target[Key] ? true : false
  )
    ? Key
    : never;
}[keyof Target];

/**
 * `Target` without its `Excluded` values: each key whose value may be `Excluded`
 * becomes optional, typed by `Kept`, and is removed when `Kept` types it `never`.
 */
export type EntriesWithout<
  Target,
  Excluded,
  Kept extends Record<keyof Target, unknown>,
> = Simplify<
  {
    -readonly [
      Key in Exclude<keyof Target, ExcludableKey<Target, Excluded>>
    ]: Target[Key];
  } & {
    -readonly [
      Key in ExcludableKey<Target, Excluded> as [Kept[Key]] extends [never]
        ? never
        : Key
    ]?: Kept[Key];
  }
>;

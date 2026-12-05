import type { ToArrayKey } from "#types/ToArrayKey.ts";

export type PropertyValue<
  Target,
  Key extends PropertyKey,
  Fallback = any,
> = Target extends null | undefined
  ? undefined
  : Key extends keyof Target
    ? Target[Key]
    : ToArrayKey<Key> extends keyof Target
      ? Target[ToArrayKey<Key>]
      : Fallback;

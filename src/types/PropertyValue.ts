import type { ToArrayKey } from "#types/ToArrayKey.ts";

/**
 * The type of a property read, `undefined` on a nullish target and `Fallback`
 * when the target does not declare the key. Numeric strings read array items.
 */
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

import { map } from "#modules/array/utils/map.ts";
import { getter } from "#modules/composer/utils/getter.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";
import type { PropertyComposers } from "#modules/composer/utils/properties.ts";

/**
 * Creates a `getter` entry for each own member of `getters`.
 *
 * @pure
 */
export function getters<
  Getters extends Record<PropertyKey, (this: never) => unknown>,
>(
  getters: Getters,
): PropertyComposers<
  {
    [Key in keyof Getters]: {
      readonly get: Getters[Key];
      readonly enumerable: false;
    };
  },
  { readonly [Key in keyof Getters]: ReturnType<Getters[Key]> }
> {
  return map(ownKeys(getters), (key) => {
    return getter(key, getters[key]);
  });
}

import { map } from "#modules/array/utils/map.ts";
import { getterComposer } from "#modules/composer/utils/getterComposer.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";
import type { PropertyComposers } from "#modules/composer/utils/propertyComposers.ts";

/** @pure */
export function getterComposers<
  Getters extends Record<PropertyKey, (this: any) => unknown>,
>(
  getters: Getters,
): PropertyComposers<
  {
    [Key in keyof Getters]: { readonly get: Getters[Key] };
  },
  { readonly [Key in keyof Getters]: ReturnType<Getters[Key]> }
> {
  return map(ownKeys(getters), (key) => {
    return getterComposer(key, getters[key]);
  });
}

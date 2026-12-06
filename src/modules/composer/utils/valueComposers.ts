import { map } from "#modules/array/utils/map.ts";
import { valueComposer } from "#modules/composer/utils/valueComposer.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";
import type { PropertyComposers } from "#modules/composer/utils/propertyComposers.ts";
import type { Writable } from "#types";

/** @pure */
export function valueComposers<const Values extends object>(
  values: Values,
): PropertyComposers<
  {
    [Key in keyof Values]: { value: Values[Key]; writable: true };
  },
  Writable<Values>
> {
  return map(ownKeys(values), (key) => {
    return valueComposer(key, values[key]);
  });
}

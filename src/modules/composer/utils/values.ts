import { map } from "#modules/array/utils/map.ts";
import { value } from "#modules/composer/utils/value.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";
import type { PropertyComposers } from "#modules/composer/utils/properties.ts";
import type { Writable } from "#types";

/**
 * Creates a `value` entry for each own member of `values`.
 *
 * @pure
 */
export function values<const Values extends object>(
  values: Values,
): PropertyComposers<
  {
    [Key in keyof Values]: { value: Values[Key]; writable: true };
  },
  Writable<Values>
> {
  return map(ownKeys(values), (key) => {
    return value(key, values[key]);
  });
}

import { map } from "#modules/array/utils/map.ts";
import { method } from "#modules/composer/utils/method.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";
import type { PropertyComposers } from "#modules/composer/utils/properties.ts";

/**
 * Creates a `method` entry for each own member of `methods`.
 *
 * @pure
 */
export function methods<
  const Methods extends Record<PropertyKey, (...args: never) => unknown>,
>(
  methods: Methods,
): PropertyComposers<
  {
    [Key in keyof Methods]: {
      value: Methods[Key];
      writable: true;
      enumerable: false;
    };
  },
  { -readonly [Key in keyof Methods]: Methods[Key] }
> {
  return map(ownKeys(methods), (key) => {
    return method(key, methods[key]);
  });
}

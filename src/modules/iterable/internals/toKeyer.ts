import { isFunction } from "#modules/function/guards/isFunction.ts";
import { memberValue } from "#modules/general/utils/memberValue.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";

// @debt The values are typed as records so `memberValue` accepts any property key; the public overloads hold the real contract.

/** @pure */
export function toKeyer(
  keyer: ((value: unknown, index: number) => PropertyKey) | PropertyKey,
): (value: Record<PropertyKey, unknown>, index: number) => PropertyKey {
  if (isPropertyKey(keyer)) {
    return (value) => {
      const key = memberValue(value, keyer);

      return isPropertyKey(key) ? key : String(key);
    };
  }

  if (!isFunction(keyer)) {
    throw new TypeError("Expected a key function or a property name.");
  }

  return keyer;
}

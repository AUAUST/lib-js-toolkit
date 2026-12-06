import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { toKeyReader } from "#modules/iterable/internals/toKeyReader.ts";

/** @pure */
export function toKeyer(
  keyer: ((value: unknown, index: number) => PropertyKey) | PropertyKey,
): (value: Record<PropertyKey, unknown>, index: number) => PropertyKey {
  const readKey = toKeyReader(keyer);

  return (value, index) => {
    const key = readKey(value, index);

    return isPropertyKey(key) ? key : String(key);
  };
}

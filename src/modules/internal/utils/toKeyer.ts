import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { toMemberReader } from "#modules/internal/utils/toMemberReader.ts";

/**
 * Resolves the "property name or callback" argument of a helper to one callback
 * giving a property key, as `toMemberReader` resolves it, a result that is no
 * property key being converted to a string.
 *
 * @throws {TypeError} when `keyer` is neither a function nor a property key.
 * @pure
 */
export function toKeyer<Value = unknown>(
  keyer: PropertyKey | ((value: Value, index: number) => unknown),
): (value: Value, index: number) => PropertyKey {
  const read = toMemberReader(keyer);

  return (value, index) => {
    const key = read(value, index);

    return isPropertyKey(key) ? key : String(key);
  };
}

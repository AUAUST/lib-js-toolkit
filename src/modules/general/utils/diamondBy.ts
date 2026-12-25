import {
  diamond,
  type DiamondOptions,
} from "#modules/general/utils/diamond.ts";
import { toMemberReader } from "#modules/general/utils/toMemberReader.ts";

/**
 * Compares the values `key` resolves from each side with `diamond`: a
 * property name reads that member, calling it when it is a method; a callback
 * receives each value.
 *
 * @throws {TypeError} when `key` is neither a function nor a property key.
 * @throws What `key`, a called member or a resolved value's `valueOf` throws.
 * @pure
 */
export function diamondBy<Value>(
  left: Value,
  right: Value,
  key: keyof Value | ((value: Value) => unknown),
  options?: DiamondOptions,
): -1 | 0 | 1 {
  const read = toMemberReader<Value>(key);

  return diamond(read(left), read(right), options);
}

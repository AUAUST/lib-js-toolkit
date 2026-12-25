import { isArray } from "#modules/array/guards/isArray.ts";
import { join } from "#modules/array/utils/join.ts";
import { map } from "#modules/array/utils/map.ts";
import { isString } from "#modules/string/guards/isString.ts";

/**
 * Converts input to a string without mutation.
 *
 * @throws {TypeError} When an object input has no conversion hook.
 * @pure
 * @shorthand s
 */
export function toString<Input extends string>(input: Input): Input;
export function toString(input: unknown): string;
export function toString(input: unknown): string {
  return isArray(input) ? convertArray(input, new Set()) : convertItem(input);
}

function convertItem(input: unknown): string {
  if (input == null) {
    return "";
  }

  return isString(input) ? input : String(input);
}

function convertArray(array: readonly unknown[], seen: Set<unknown>): string {
  if (seen.has(array)) {
    return "";
  }

  seen.add(array);

  const converted = map(array, (item) => {
    return isArray(item) ? convertArray(item, seen) : convertItem(item);
  });

  seen.delete(array);

  return join(converted, ",");
}

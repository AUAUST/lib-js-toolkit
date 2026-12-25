import { isArray } from "#modules/array/guards/isArray.ts";
import { filterMap } from "#modules/array/utils/filterMap.ts";
import { join } from "#modules/array/utils/join.ts";
import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isSymbol } from "#modules/guard/guards/isSymbol.ts";
import { isNaN } from "#modules/number/guards/isNaN.ts";
import { isString } from "#modules/string/guards/isString.ts";
import { toString } from "#modules/string/utils/toString.ts";

const defaultTagPattern = /^\[object [^\]]+\]$/;

/**
 * Returns a human-readable string or undefined when input has no interpretation;
 * never mutates input.
 *
 * @pure
 */
export function parseString(input: unknown): string | undefined {
  return isArray(input) ? parseItems(input, new Set()) : parseItem(input);
}

function parseItem(input: unknown): string | undefined {
  if (input == null || isFunction(input) || isNaN(input)) {
    return;
  }

  if (isString(input)) {
    return input;
  }

  if (isSymbol(input)) {
    return input.description;
  }

  const result = toString(input);

  return defaultTagPattern.test(result) ? undefined : result;
}

function parseItems(
  array: readonly unknown[],
  seen: Set<unknown>,
): string | undefined {
  if (seen.has(array)) {
    return;
  }

  seen.add(array);

  const items = filterMap(array, (item) => {
    return isArray(item) ? parseItems(item, seen) : parseItem(item);
  });

  seen.delete(array);

  return items.length ? join(items, ", ") : undefined;
}

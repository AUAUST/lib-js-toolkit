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
  return parse(input, new Set());
}

function parse(input: unknown, seen: Set<unknown>): string | undefined {
  if (input == null || isFunction(input) || isNaN(input)) {
    return;
  }

  if (isString(input)) {
    return input;
  }

  if (isSymbol(input)) {
    return input.description;
  }

  if (isArray(input)) {
    if (seen.has(input)) {
      return;
    }

    seen.add(input);

    const elements = filterMap(input, (element) => {
      return parse(element, seen);
    });

    seen.delete(input);

    return elements.length ? join(elements, ", ") : undefined;
  }

  const result = toString(input);

  return defaultTagPattern.test(result) ? undefined : result;
}

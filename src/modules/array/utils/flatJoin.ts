import { isArray } from "#modules/array/guards/isArray.ts";
import { join } from "#modules/array/utils/join.ts";
import { isString } from "#modules/string/guards/isString.ts";
import type { Maybe } from "#types";

/**
 * Joins the leaves of arrays nested at any depth as `join` does; strings stay
 * whole leaves. A nullish value returns `undefined`.
 *
 * @throws {TypeError} when the value is neither an array nor a string, or
 * a leaf is a symbol.
 * @pure
 */
export function flatJoin(
  value: string | readonly unknown[],
  separator?: string,
): string;
export function flatJoin(
  value: Maybe<string | readonly unknown[]>,
  separator?: string,
): string | undefined;
export function flatJoin(
  value: Maybe<string | readonly unknown[]>,
  separator?: string,
): string | undefined {
  if (value == null) {
    return;
  }

  if (isString(value)) {
    return join([value], separator);
  }

  if (!isArray(value)) {
    throw new TypeError("Expected an array or a string.");
  }

  const leaves: unknown[] = [];

  collectLeaves(value, leaves);

  return join(leaves, separator);
}

function collectLeaves(array: readonly unknown[], leaves: unknown[]): void {
  for (const item of array) {
    if (isArray(item)) {
      collectLeaves(item, leaves);
    } else {
      leaves.push(item);
    }
  }
}

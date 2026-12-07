import { flat } from "#modules/iterable/utils/flat.ts";
import { join } from "#modules/iterable/utils/join.ts";
import { isString } from "#modules/string/guards/isString.ts";
import type { Maybe } from "#types";

/**
 * Joins the leaves of non-string iterables nested at any depth as `join`
 * does, reading each once; strings stay whole leaves. A nullish value
 * returns `undefined`.
 *
 * @throws {TypeError} when the value is not iterable, the separator is not a
 * string or a leaf is a symbol.
 * @pure
 */
export function flatJoin(value: Iterable<unknown>, separator?: string): string;
export function flatJoin(
  value: Maybe<Iterable<unknown>>,
  separator?: string,
): string | undefined;
export function flatJoin(
  value: Maybe<Iterable<unknown>>,
  separator?: string,
): string | undefined {
  if (value != null) {
    return join(isString(value) ? [value] : flat(value, Infinity), separator);
  }
}

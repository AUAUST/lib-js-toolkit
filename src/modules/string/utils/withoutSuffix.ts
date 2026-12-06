import { beforeSuffix } from "#modules/string/utils/beforeSuffix.ts";
import type { Maybe } from "#types";

/**
 * Returns the string without the suffix, or the string unchanged when it does
 * not end with it. A nullish string returns `undefined`.
 *
 * @pure
 */
export function withoutSuffix(string: string, suffix: string): string;
export function withoutSuffix(
  string: null | undefined,
  suffix: string,
): undefined;
export function withoutSuffix(
  string: Maybe<string>,
  suffix: string,
): string | undefined;
export function withoutSuffix(
  string: Maybe<string>,
  suffix: string,
): string | undefined {
  if (string != null) {
    return beforeSuffix(string, suffix) ?? string;
  }
}

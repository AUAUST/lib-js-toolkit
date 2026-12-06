import { afterPrefix } from "#modules/string/utils/afterPrefix.ts";
import type { Maybe } from "#types";

/**
 * Returns the string without the prefix, or the string unchanged when it does
 * not start with it. A nullish string returns `undefined`.
 *
 * @pure
 */
export function withoutPrefix(string: string, prefix: string): string;
export function withoutPrefix(
  string: null | undefined,
  prefix: string,
): undefined;
export function withoutPrefix(
  string: Maybe<string>,
  prefix: string,
): string | undefined;
export function withoutPrefix(
  string: Maybe<string>,
  prefix: string,
): string | undefined {
  if (string != null) {
    return afterPrefix(string, prefix) ?? string;
  }
}

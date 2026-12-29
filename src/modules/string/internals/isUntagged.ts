import { getTag } from "#modules/object/utils/getTag.ts";

/**
 * Tells whether an object has no `Symbol.toStringTag` and the native tag of a
 * plain object or an error, so it is no built-in detected by a brand check, unless
 * its prototype was replaced; `false` for a proxy whose traps prevent telling.
 *
 * @pure
 */
export function isUntagged(value: object): boolean {
  try {
    if (Symbol.toStringTag in value) {
      return false;
    }

    const tag = getTag(value);

    return tag === "[object Object]" || tag === "[object Error]";
  } catch {
    return false;
  }
}

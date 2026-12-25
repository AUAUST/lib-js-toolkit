import { proto } from "#modules/object/utils/proto.ts";

/**
 * Checks for an object literal, another realm's included, or a null-prototype
 * object; class instances, iterables and objects with a `Symbol.toStringTag` fail.
 *
 * @pure
 */
export function isPlainObject(
  candidate: unknown,
): candidate is Record<string, unknown> {
  if (
    !candidate ||
    typeof candidate !== "object" ||
    Symbol.toStringTag in candidate ||
    Symbol.iterator in candidate
  ) {
    return false;
  }

  const prototype = proto(candidate);

  return (
    prototype === null ||
    prototype === Object.prototype ||
    proto(prototype) === null
  );
}

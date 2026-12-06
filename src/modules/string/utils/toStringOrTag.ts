import { isFunction } from "#modules/function/guards/isFunction.ts";
import { valueOf } from "#modules/general/utils/valueOf.ts";
import { isObject } from "#modules/object/guards/isObject.ts";
import { getTag } from "#modules/object/utils/getTag.ts";

/**
 * Converts any input with `String` after `valueOf`, never mutating it; an
 * object left without a callable `toString` or `Symbol.toPrimitive`, such as a
 * null-prototype object, gives its `Object.prototype.toString` tag instead.
 *
 * @throws {TypeError} When a conversion hook throws or returns an object.
 * @pure
 */
export function toStringOrTag(input: unknown): string {
  const resolved = valueOf(input);

  if (
    (isObject(resolved) || isFunction(resolved)) &&
    !hasStringHook(resolved)
  ) {
    return getTag(resolved);
  }

  return String(resolved);
}

function hasStringHook(value: object): boolean {
  return (
    isFunction(Reflect.get(value, Symbol.toPrimitive)) ||
    isFunction(Reflect.get(value, "toString"))
  );
}

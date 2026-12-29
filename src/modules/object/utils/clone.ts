import { isArray } from "#modules/array/guards/isArray.ts";
import { isPlainObject } from "#modules/object/guards/isPlainObject.ts";
import { setOwn } from "#modules/object/internals/setOwn.ts";
import { keys } from "#modules/object/utils/keys.ts";

/**
 * Options of `clone`.
 */
export interface CloneOptions {
  /**
   * Copies arrays recursively instead of keeping them by reference.
   *
   * @default false
   */
  arrays?: boolean;
}

/**
 * Copies plain objects recursively into new ordinary objects, reading own
 * enumerable string keys; arrays are copied only with `{ arrays: true }`. Any
 * other value, class instances included, is kept by reference.
 *
 * @pure
 * @native variant structuredClone
 */
export function clone<Value>(value: Value, options?: CloneOptions): Value;
export function clone(value: unknown, options: CloneOptions = {}): unknown {
  if (isArray(value)) {
    return options.arrays === true
      ? value.map((item) => {
          return clone(item, options);
        })
      : value;
  }

  if (!isPlainObject(value)) {
    return value;
  }

  const copy: Record<string, unknown> = {};

  for (const key of keys(value)) {
    setOwn(copy, key, clone(value[key], options));
  }

  return copy;
}

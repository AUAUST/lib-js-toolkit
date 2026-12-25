import { isFunction } from "#modules/function/guards/isFunction.ts";
import { isPropertyKey } from "#modules/guard/guards/isPropertyKey.ts";
import { isPlainObject } from "#modules/object/guards/isPlainObject.ts";
import { setOwn } from "#modules/object/internals/setOwn.ts";
import { entries } from "#modules/object/utils/entries.ts";
import type { Flattened } from "#types";

type PathKeyer<Key extends PropertyKey> = (
  path: readonly string[],
) => Key | undefined;

/**
 * Returns a new object holding the leaves of nested plain objects at its root,
 * reading own enumerable string keys. A string separator joins each leaf's path
 * into its key; a keyer builds the key from the path instead, skipping the leaf
 * when it returns `undefined`.
 *
 * @throws {TypeError} when the keyer returns neither a property key
 * nor `undefined`.
 * @pure
 */
export function flatten<
  const Target extends object,
  const Separator extends string = ".",
>(target: Target, separator?: Separator): Flattened<Target, Separator>;
export function flatten<Key extends PropertyKey>(
  target: object,
  keyer: PathKeyer<Key>,
): Partial<Record<Key, unknown>>;
export function flatten(
  target: object,
  separator: string | PathKeyer<PropertyKey> = ".",
): Record<PropertyKey, unknown> {
  const flattened: Record<PropertyKey, unknown> = {};

  if (isFunction(separator)) {
    collectKeyedLeaves(target, [], separator, flattened);
  } else {
    collectJoinedLeaves(target, "", separator, flattened);
  }

  return flattened;
}

function collectJoinedLeaves(
  target: object,
  prefix: string,
  separator: string,
  flattened: Record<PropertyKey, unknown>,
): void {
  for (const [key, value] of entries(target)) {
    const leafKey = `${prefix}${key}`;

    if (isPlainObject(value)) {
      collectJoinedLeaves(
        value,
        `${leafKey}${separator}`,
        separator,
        flattened,
      );
    } else {
      setOwn(flattened, leafKey, value);
    }
  }
}

function collectKeyedLeaves(
  target: object,
  path: readonly string[],
  keyer: PathKeyer<PropertyKey>,
  flattened: Record<PropertyKey, unknown>,
): void {
  for (const [key, value] of entries(target)) {
    const leafPath = [...path, key];

    if (isPlainObject(value)) {
      collectKeyedLeaves(value, leafPath, keyer, flattened);

      continue;
    }

    const leafKey = keyer(leafPath);

    if (leafKey === undefined) {
      continue;
    }

    if (!isPropertyKey(leafKey)) {
      throw new TypeError(
        `flatten keyer returned an invalid property key: ${String(leafKey)}`,
      );
    }

    setOwn(flattened, leafKey, value);
  }
}

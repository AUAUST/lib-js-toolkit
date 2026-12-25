import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import { set } from "#modules/object/utils/set.ts";
import type { Constructor, InitializedProperty } from "#types";

/**
 * Returns an own property, even `undefined`, or sets it to a new `Constructor()`
 * and returns that.
 *
 * @pure
 */
export function getOrCreate<
  Target extends object,
  Key extends PropertyKey,
  Create extends Constructor<unknown, []>,
>(
  target: Target,
  key: Key,
  Constructor: Create,
): InitializedProperty<Target, Key, InstanceType<Create>>;
export function getOrCreate(
  target: Record<PropertyKey, unknown>,
  key: PropertyKey,
  Constructor: Constructor<unknown, []>,
): unknown {
  if (hasOwn(target, key)) {
    return target[key];
  }

  const created = new Constructor();

  set(target, key, created);

  return created;
}

import type { Assigned } from "#types";

/**
 * `Target` with `Key` holding `Value`, or without `Key` where `Value`
 * is `undefined`.
 */
export type SetOrDeleted<Target, Key extends PropertyKey, Value> = [
  Value,
] extends [undefined]
  ? Omit<Target, Key>
  : undefined extends Value
    ? | Omit<Target, Key>
      | Assigned<Target, [Record<Key, Exclude<Value, undefined>>]>
    : Assigned<Target, [Record<Key, Value>]>;

/**
 * Assigns a property in place, or deletes it when the value is `undefined`,
 * and returns the target.
 *
 * @confined
 */
export function setOrDelete<
  Target extends object,
  Key extends PropertyKey,
  Value,
>(target: Target, key: Key, value: Value): SetOrDeleted<Target, Key, Value>;
export function setOrDelete(
  target: Record<PropertyKey, unknown>,
  key: PropertyKey,
  value: unknown,
) {
  if (value === undefined) {
    delete target[key];
  } else {
    target[key] = value;
  }

  return target;
}

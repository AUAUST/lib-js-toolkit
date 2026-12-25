import { defineProperty } from "#modules/object/utils/defineProperty.ts";

/**
 * Sets `key` as an own property of a plain `target` this library just created,
 * `__proto__` included, which an assignment would take for the prototype.
 */
export function setOwn<Value>(
  target: Record<PropertyKey, Value>,
  key: PropertyKey,
  value: Value,
): void {
  if (key === "__proto__") {
    defineProperty(target, key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true,
    });
  } else {
    target[key] = value;
  }
}

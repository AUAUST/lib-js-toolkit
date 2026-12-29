import { isString } from "#modules/string/guards/isString.ts";
import { inherits } from "#modules/string/internals/inherits.ts";

/**
 * Renders an error for `inspect` by its name and message, never calling an
 * accessor; `undefined` for any other object.
 *
 * @pure
 */
export function inspectError(value: object): string | undefined {
  if (!inherits(value, Error.prototype)) {
    return;
  }

  const name = inheritedDataValue(value, "name");
  const message = inheritedDataValue(value, "message");
  const label = isString(name) && name ? name : "Error";

  return isString(message) && message ? `${label}: ${message}` : label;
}

function inheritedDataValue(value: object, key: PropertyKey) {
  for (
    let current: object | null = value;
    current !== null;
    current = Reflect.getPrototypeOf(current)
  ) {
    const descriptor = Reflect.getOwnPropertyDescriptor(current, key);

    if (descriptor) {
      return "value" in descriptor ? descriptor.value : undefined;
    }
  }
}

import { isObject } from "#modules/object/guards/isObject.ts";
import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";
import type { PropertyComposer } from "#modules/composer/utils/property.ts";

/**
 * Accepts an object with a `name` whose other own keys are all property
 * descriptor attributes.
 *
 * @pure
 */
export function isPropertyComposer(value: unknown): value is PropertyComposer {
  if (!isObject(value) || !hasOwn(value, "name")) {
    return false;
  }

  return ownKeys(value).every((key) => {
    return (
      key === "name" ||
      key === "value" ||
      key === "get" ||
      key === "set" ||
      key === "writable" ||
      key === "enumerable" ||
      key === "configurable"
    );
  });
}

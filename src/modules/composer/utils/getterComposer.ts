import { propertyComposer } from "#modules/composer/utils/propertyComposer.ts";

/** @pure */
export function getterComposer<
  Key extends PropertyKey,
  Getter extends (this: any) => unknown,
>(key: Key, get: Getter) {
  return propertyComposer(key, {
    get,
  });
}

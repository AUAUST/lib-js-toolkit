import { hasOwn } from "#modules/object/utils/hasOwn.ts";
import type { PropertyDescriptor } from "#types";

/**
 * An entry `compose` defines: a property descriptor and its `name`.
 */
export type PropertyComposer<
  Name extends PropertyKey = PropertyKey,
  Descriptor extends PropertyDescriptor = PropertyDescriptor,
> = Descriptor & {
  name: Name;
};

/**
 * A data or accessor descriptor, never mixing their attributes.
 */
export type PropertyCompositionDescriptor = Pick<
  PropertyDescriptor,
  "enumerable" | "configurable"
> &
  (
    | {
        value?: unknown;
        writable?: boolean;
        get?: never;
        set?: never;
      }
    | {
        get?: PropertyDescriptor["get"];
        set?: PropertyDescriptor["set"];
        value?: never;
        writable?: never;
      }
  );

/**
 * Creates an entry defining `key` with `descriptor`. Omitted attributes default
 * to enumerable and configurable, and a data property to read-only.
 *
 * @pure
 */
export function property<
  Key extends PropertyKey,
  const Descriptor extends PropertyCompositionDescriptor,
>(key: Key, descriptor: Descriptor): PropertyComposer<Key, Descriptor> {
  const defaults: PropertyDescriptor = (
    hasOwn(descriptor, "get") || hasOwn(descriptor, "set")
  )
    ? {
        get: undefined,
        set: undefined,
      }
    : {
        value: undefined,
        writable: false,
      };

  return {
    ...defaults,
    enumerable: true,
    configurable: true,
    ...descriptor,
    name: key,
  };
}

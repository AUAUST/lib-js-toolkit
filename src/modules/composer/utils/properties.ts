import { map } from "#modules/array/utils/map.ts";
import {
  property,
  type PropertyComposer,
  type PropertyCompositionDescriptor,
} from "#modules/composer/utils/property.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";
import type { DefinedProperties } from "#types";

declare const descriptors: unique symbol;

/**
 * The entries a plural factory returns, carrying the properties they define for
 * `compose`; `Forwarded` holds those typed by the target.
 */
export type PropertyComposers<
  Descriptors extends Record<PropertyKey, PropertyCompositionDescriptor>,
  Properties extends object = DefinedProperties<
    Descriptors,
    Record<PropertyKey, undefined>
  >,
  Forwarded = never,
> = {
  [Key in keyof Descriptors]-?: PropertyComposer<Key, Descriptors[Key]>;
}[keyof Descriptors][] & {
  [descriptors]?: {
    descriptors: Descriptors;
    properties: Properties;
    forwarded: Forwarded;
  };
};

/**
 * The properties a plural factory's result defines, or `Otherwise` for
 * any other `Head`.
 */
export type ComposedProperties<
  Head,
  Otherwise = never,
> = typeof descriptors extends keyof Head
  ? Head extends {
      [descriptors]?: { properties: infer Properties extends object };
    }
    ? Properties
    : never
  : Otherwise;

/**
 * The `Forwarded` members a plural factory's result carries, `never` for
 * any other `Head`.
 */
export type ComposedForwarded<Head> = typeof descriptors extends keyof Head
  ? Head extends { [descriptors]?: { forwarded: infer Forwarded } }
    ? Forwarded
    : never
  : never;

/**
 * Creates a `property` entry for each own member of `descriptors`.
 *
 * @pure
 */
export function properties<
  const Descriptors extends Record<PropertyKey, PropertyCompositionDescriptor>,
>(descriptors: Descriptors): PropertyComposers<Descriptors> {
  return map(ownKeys(descriptors), (key) => {
    return property(key, descriptors[key]);
  });
}

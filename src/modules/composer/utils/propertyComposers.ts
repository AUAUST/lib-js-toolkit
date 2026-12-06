import { map } from "#modules/array/utils/map.ts";
import {
  propertyComposer,
  type PropertyComposer,
  type PropertyCompositionDescriptor,
} from "#modules/composer/utils/propertyComposer.ts";
import { ownKeys } from "#modules/object/utils/ownKeys.ts";
import type { DefinedProperties } from "#types";

declare const descriptors: unique symbol;

export type PropertyComposers<
  Descriptors extends Record<PropertyKey, PropertyCompositionDescriptor>,
  Properties extends object = DefinedProperties<
    Descriptors,
    Record<PropertyKey, undefined>
  >,
> = {
  [Key in keyof Descriptors]-?: PropertyComposer<Key, Descriptors[Key]>;
}[keyof Descriptors][] & {
  [descriptors]?: { descriptors: Descriptors; properties: Properties };
};

export type ComposedProperties<Head> = typeof descriptors extends keyof Head
  ? Head extends {
      [descriptors]?: { properties: infer Properties extends object };
    }
    ? Properties
    : never
  : never;

/** @pure */
export function propertyComposers<
  const Descriptors extends Record<PropertyKey, PropertyCompositionDescriptor>,
>(descriptors: Descriptors): PropertyComposers<Descriptors> {
  return map(ownKeys(descriptors), (key) => {
    return propertyComposer(key, descriptors[key]);
  });
}

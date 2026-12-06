import type { DefinedProperties, Extended, PropertyDescriptor } from "#types";

type DefineProperty = <
  Target extends object,
  Key extends PropertyKey,
  const Descriptor extends PropertyDescriptor,
>(
  target: Target,
  key: Key,
  descriptor: Descriptor & ThisType<Target & Record<PropertyKey, any>>,
) => Extended<Target, DefinedProperties<Record<Key, Descriptor>, Target>>;

/** @confined */
export const defineProperty = Object.defineProperty as DefineProperty;

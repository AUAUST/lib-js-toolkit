import type { DefinedProperties, Extended, PropertyDescriptor } from "#types";

type DefineProperties = <
  Target extends object,
  const Descriptors extends Record<PropertyKey, PropertyDescriptor>,
>(
  target: Target,
  descriptors: Descriptors & ThisType<Target & Record<PropertyKey, any>>,
) => Extended<Target, DefinedProperties<Descriptors, Target>>;

/** @confined */
export const defineProperties = Object.defineProperties as DefineProperties;

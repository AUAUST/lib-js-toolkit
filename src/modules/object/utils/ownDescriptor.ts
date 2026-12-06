import type { PropertyValue } from "#types";

/** @pure */
export const ownDescriptor: <Target extends {}, Key extends PropertyKey>(
  target: Target,
  key: Key,
) =>
  | TypedPropertyDescriptor<PropertyValue<Target, Key>>
  | undefined = Object.getOwnPropertyDescriptor;

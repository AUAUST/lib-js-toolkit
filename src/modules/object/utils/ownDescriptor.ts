import type { PropertyValue } from "#types";

export const ownDescriptor: <Target extends {}, Key extends PropertyKey>(
  target: Target,
  key: Key,
) =>
  | TypedPropertyDescriptor<PropertyValue<Target, Key>>
  | undefined = Object.getOwnPropertyDescriptor;

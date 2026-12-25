import type { PropertyValue } from "#types";

/**
 * @pure
 * @native equal Object.getOwnPropertyDescriptor
 */
export const ownDescriptor: <Target extends {}, Key extends PropertyKey>(
  target: Target,
  key: Key,
) =>
  | TypedPropertyDescriptor<PropertyValue<Target, Key>>
  | undefined = Object.getOwnPropertyDescriptor;
